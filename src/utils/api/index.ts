import { fetchOptions } from "@/utils/access-token";
import { ApiBaseCommonI18n, ApiBaseCommonSerialNumber } from "@/utils/ServerApi";
import { stringify } from "qs";

/**
 * 获取国际化资源信息
 */
export async function getI18nResources() {
  return fetch(ApiBaseCommonI18n, fetchOptions()).then((res) => res.json());
}

/**
 * 获取序列号、流水号
 * @param serialName 前缀
 * @param len 除了前缀外的序列号、流水号长度
 */
export function getSerialNumber(serialName: string, len = 6) {
  return fetch(
    ApiBaseCommonSerialNumber + serialName + '?' + stringify({ len }),
    fetchOptions(),
  ).then((res) => res.text());
}
