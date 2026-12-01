import { getAuthHeaders } from "@/utils/access-token";
import type { AxiosResponse } from "axios";
import { downloadBlob, getContentDispositionFileName } from "./download";

export function authHeaderInterceptor(url: string, options: any) {
  const authHeader = getAuthHeaders();
  const opts = options.download === true && !options.responseType ? { responseType: 'blob' } : {};
  return {
    url: `${url}`,
    options: {
      ...options,
      ...opts,
      interceptors: true,
      headers: { ...(options.headers || {}), ...authHeader },
    },
  };
}

export function downloadResponseInterceptor<T = any>(response: AxiosResponse<T>) {
  // axios
  // @ts-ignore
  const download = response.config?.download;
  if (download && response.status >= 200 && response.status < 300) {
    // 提取文件名
    const headers = response.headers;
    let contentDisposition;
    // @ts-ignore
    if (headers?.get instanceof Function) {
      // umi-request
      contentDisposition = headers?.get('content-disposition');
    } else {
      // axios
      contentDisposition = headers['content-disposition'];
    }
    const filename = getContentDispositionFileName(contentDisposition || '');
    if (response.data instanceof ArrayBuffer || response.data instanceof Blob) {
      // axios
      downloadBlob(response.data, filename);
      // @ts-ignore
    } else if (response.arrayBuffer instanceof Function) {
      // umi-request
      // @ts-ignore
      const arrayBuffer = response.arrayBuffer();
      arrayBuffer.then((arr: BlobPart) => {
        downloadBlob(arr, filename);
      });
    } else {
      console.warn('无法处理此下载文件请求，请指明 responseType 类型为 arraybuffer/blob');
    }
  }
  return response;
}
