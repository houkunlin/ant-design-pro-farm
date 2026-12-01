import isNil from "@/utils/lodash/isNil";
import { getQueryString } from "@/utils/str";

/**
 * 获取路径中的 accessToken 参数
 */
export function getPathAccessTokenObj(): { hash: boolean; search: boolean; params: any } | null {
  const hash = getQueryString(window.location.hash);
  const hashParams = new URLSearchParams(hash);
  const hashAccessToken = `${hashParams.get('access_token') ?? ''}`.trim();
  if (hashAccessToken.length > 0) {
    return { hash: true, search: false, params: hashParams };
  }
  const search = getQueryString(window.location.search);
  const searchParams = new URLSearchParams(search);
  const searchAccessToken = `${searchParams.get('access_token') ?? ''}`.trim();
  if (searchAccessToken.length > 0) {
    return { hash: false, search: true, params: searchParams };
  }
  return null;
}

/**
 * 获取路径中的 accessToken 参数
 */
export function getPathAccessToken(): string | null {
  const hash = getQueryString(window.location.hash);
  const hashParams = new URLSearchParams(hash);
  const hashAccessToken = `${hashParams.get('access_token') ?? ''}`.trim();
  if (hashAccessToken.length > 0) {
    return hashAccessToken;
  }
  const search = getQueryString(window.location.search);
  const searchParams = new URLSearchParams(search);
  const searchAccessToken = `${searchParams.get('access_token') ?? ''}`.trim();
  if (searchAccessToken.length > 0) {
    return searchAccessToken;
  }
  return null;
}

/**
 * 获取 AccessToken
 */
export function getAccessToken() {
  return localStorage.getItem('ACCESS-TOKEN') || sessionStorage.getItem('ACCESS-TOKEN');
}

/**
 * 设置 AccessToken
 * @param token Token
 * @param useLocalStorage 使用 localStorage 存储Token
 */
export function setAccessToken(token?: string | null, useLocalStorage: boolean = true) {
  if (token != null) {
    if (useLocalStorage) {
      localStorage.setItem('ACCESS-TOKEN', token);
    } else {
      sessionStorage.setItem('ACCESS-TOKEN', token);
    }
  } else {
    localStorage.removeItem('ACCESS-TOKEN');
    sessionStorage.removeItem('ACCESS-TOKEN');
  }
}

export function getAuthHeaders(): {} | {
  Authorization: string;
} {
  const token = getAccessToken();
  if (isNil(token)) {
    return {};
  }
  return { Authorization: 'Bearer ' + token };
}

export function fetchOptions(method: string = 'GET'): any {
  const authHeader = getAuthHeaders();
  return {
    method,
    headers: { ...authHeader },
  };
}
