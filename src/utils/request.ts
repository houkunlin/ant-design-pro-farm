import { getAuthHeaders } from '@/utils/access-token';
import { getData } from '@/utils/request-config';
import { downloadBlob, getContentDispositionFileName } from '@/utils/request-config/download';
import axios, { type AxiosError, type AxiosRequestConfig } from 'axios';

export interface RequestOptions extends AxiosRequestConfig {
  /**
   * 下载请求：响应会自动保存为文件（responseType 自动设为 blob）
   */
  download?: boolean;
  /**
   * 请求失败时不弹出全局错误提示，由调用方自行处理
   */
  skipErrorHandler?: boolean;
}

/**
 * 统一业务请求客户端（基于 axios）。
 *
 * 替代 umi plugin-request 的遗留封装：
 * - 自动注入认证头（access-token）
 * - 下载响应自动保存文件
 * - 业务失败（success=false）与 HTTP/网络错误统一转为 Error，
 *   由调用方或 TanStack Query 的 QueryCache/MutationCache 决定如何提示
 */
export const request = axios.create({
  baseURL: `${SYSTEM_CONTEXT_PATH}/api`,
  timeout: 30_000,
});

request.interceptors.request.use((config) => {
  const options = config as RequestOptions;
  if (options.download && !config.responseType) {
    config.responseType = 'blob';
  }
  const authHeader = getAuthHeaders();
  if ('Authorization' in authHeader) {
    config.headers.set('Authorization', authHeader.Authorization);
  }
  return config;
});

request.interceptors.response.use(
  (response) => {
    const options = response.config as RequestOptions;
    if (options.download && response.status >= 200 && response.status < 300) {
      const filename = getContentDispositionFileName(response.headers['content-disposition'] ?? '');
      const data = response.data as unknown;
      if (data instanceof Blob || data instanceof ArrayBuffer) {
        downloadBlob(data, filename);
      }
    }
    // 业务失败：与后端约定的响应结构 success=false 时抛出错误
    const data = response.data as { success?: boolean; message?: string } | undefined;
    if (data && typeof data === 'object' && data.success === false) {
      const error = new Error(data.message ?? '请求失败');
      (error as Error & { data?: unknown }).data = response.data;
      return Promise.reject(error);
    }
    return response;
  },
  (error: AxiosError) => {
    const data = getData(error);
    const normalized = new Error(
      (data as { message?: string } | undefined)?.message ?? error.message,
    );
    (normalized as Error & { data?: unknown }).data = data;
    (normalized as Error & { response?: AxiosError['response'] }).response = error.response;
    return Promise.reject(normalized);
  },
);

/**
 * 请求并直接返回响应 data（默认返回值约定，与官方 useRequest 一致）。
 */
export async function requestData<T = unknown>(config: RequestOptions): Promise<T> {
  return request.request<T>(config).then((response) => response.data);
}
