
/**
 * 处理 ant-design 的分页参数，保持与后端格式一致
 * @param params 查询参数
 * @param sorter 排序参数
 * @param filter 过滤参数
 */
export function transformParams(
  params?: API.PageParams,
  sorter?: Record<string, any>,
  filter?: Record<string, any>,
): any {
  const filterParams: any = {};
  if (filter) {
    Object.keys(filter).forEach((key) => {
      filterParams[key] = filter[key]?.join(',');
    });
  }
  const result: any = {
    ...params,
    ...filterParams,
    sort: undefined,
  };
  if (sorter) {
    const strings = Object.keys(sorter).map((key) => `${key},${sorter[key]}`);
    result.sort = strings[0] || undefined;
  }
  return result;
}

/**
 * 把 children 长度为 0 的字段设置为 null 。
 * 后端返回的树形结构数据处理成 AntDesignPro ProTable 组件所需要的数据结构信息
 * @param res
 */
export function treeList2Antd(res: any) {
  const removeEmptyChildren: (data: any[]) => void = (data: any[]) => {
    if (data == null) {
      return;
    }
    for (const d of data) {
      const children: any[] = d.children || [];
      if (children.length === 0) {
        d.children = null;
      } else {
        removeEmptyChildren(children);
      }
    }
  };
  removeEmptyChildren(res);
  return { data: res, success: true, total: 0 };
}
