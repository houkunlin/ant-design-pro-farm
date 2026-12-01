import { fetchOptions } from "@/utils/access-token";
import { ApiBaseDict } from "@/utils/ServerApi";
import { stringify } from "qs";


function handleDictChildren(value: any) {
  const children = value.children || [];
  if (children.length === 0) {
    return { ...value, label: value.title, value: value.value, children: undefined };
  }
  return {
    ...value,
    label: value.title,
    value: value.value,
    children: children.map(handleDictChildren).sort((a: any, b: any) => a.sorted - b.sorted),
  };
}

/**
 * 获取数据字典
 * @param params 请求参数
 */
export async function getDict(params?: { dict: string } & Record<string, any>) {
  return fetch(ApiBaseDict + '?' + stringify(params), fetchOptions())
    .then((res) => res.json())
    .then((dictType: { children: any[] | null }) => {
      if (!dictType || dictType.children == null || dictType.children.length === 0) {
        return [];
      }
      const children = dictType.children || [];
      return children.map(handleDictChildren).sort((a: any, b: any) => a.sorted - b.sorted);
    });
}

export async function getDictText(params?: { dict: string; value: string } & Record<string, any>) {
  return fetch(ApiBaseDict + '?' + stringify(params), fetchOptions()).then((res) =>
    res.text(),
  );
}
