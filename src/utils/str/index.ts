import { getAccessToken } from "@/utils/access-token";
import isNil from "@/utils/lodash/isNil";

const reg =
  /(((^https?:(?:\/\/)?)(?:[-;:&=\+\$,\w]+@)?[A-Za-z0-9.-]+(?::\d+)?|(?:www.|[-;:&=\+\$,\w]+@)[A-Za-z0-9.-]+)((?:\/[\+~%\/.\w-_]*)?\??(?:[-\+=&;%@.\w_]*)#?(?:[\w]*))?)$/;

function serializeParams(params: any) {
  return new URLSearchParams(
    Object.entries(params)
      .filter(([, value]) => value !== undefined)
      .map(([k, v]) => [k, v === null ? '' : String(v)]),
  );
}

export function stringify(params: any) {
  const urlSearchParams = serializeParams(params ?? {});
  return urlSearchParams.toString();
}

/**
 * 判断是否是URL
 * @param path 地址
 */
export function isUrl(path: string): boolean {
  return reg.test(path);
}

/**
 * URL 加入 AccessToken 参数
 * @param url URL地址
 * @param query 其他查询参数
 */
export function urlJoinToken(url?: string, query?: { [key: string]: any }) {
  if (isNil(url)) {
    return '';
  }
  const queryStr = query
    ? stringify({ ...query, access_token: getAccessToken() })
    : 'access_token=' + getAccessToken();
  if (url.includes('?')) {
    return url + '&' + queryStr;
  }
  return url + '?' + queryStr;
}

export function getQueryString(params: string) {
  const indexOf = params.indexOf('?');
  if (indexOf >= 0) {
    return params.substring(indexOf + 1);
  }
  return '';
}

/**
 * 获得跳转下载地址
 * @param url 请求地址
 * @param params 查询参数
 * @param accessTokenKey Token的key
 */
export function getJumpDownloadUrl(
  url: string,
  params: any = {},
  accessTokenKey = 'access_token',
) {
  const query = params || {};
  query[accessTokenKey] = getAccessToken();
  const queryStr = stringify(query);
  if (url.startsWith(SYSTEM_CONTEXT_PATH)) {
    return url + '?' + queryStr;
  }
  return SYSTEM_CONTEXT_PATH + url + '?' + queryStr;
}

/**
 * 跳转下载地址
 * @param url 请求地址
 * @param params 查询参数
 * @param accessTokenKey Token的key
 */
export function jumpDownload(url: string, params: any = {}, accessTokenKey = 'access_token') {
  const jumpUrl = getJumpDownloadUrl(url, params, accessTokenKey);
  window.open(jumpUrl);
}
