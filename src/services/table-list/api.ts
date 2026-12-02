import dayjs from 'dayjs';
import { waitTime } from '../mock';

// 移植自官方 mock/listTableList.ts：模块级内存数据源
const genList = (current: number, pageSize: number) => {
  const tableListDataSource: API.RuleListItem[] = [];

  for (let i = 0; i < pageSize; i += 1) {
    const index = (current - 1) * 10 + i;
    tableListDataSource.push({
      key: index,
      disabled: i % 6 === 0,
      href: 'https://ant.design',
      avatar: [
        'https://gw.alipayobjects.com/zos/rmsportal/eeHMaZBwmTvLdIwMfBpg.png',
        'https://gw.alipayobjects.com/zos/rmsportal/udxAbMEhpwthVVcjLXik.png',
      ][i % 2],
      name: `TradeCode ${index}`,
      owner: '曲丽丽',
      desc: '这是一段描述',
      callNo: Math.floor(Math.random() * 1000),
      status: Math.floor(Math.random() * 10) % 4,
      updatedAt: dayjs().format('YYYY-MM-DD'),
      createdAt: dayjs().format('YYYY-MM-DD'),
      progress: Math.ceil(Math.random() * 100),
    });
  }
  tableListDataSource.reverse();
  return tableListDataSource;
};

let tableListDataSource = genList(1, 100);

type RuleParams = API.PageParams &
  Partial<API.RuleListItem> & {
    sorter?: Record<string, string>;
    filter?: Record<string, string[]>;
  };

/**
 * 查询规则列表（ProTable request 签名兼容）。
 */
export async function rule(
  params: RuleParams = {},
  sort: Record<string, any> = {},
  filter: Record<string, any> = {},
): Promise<{ data: API.RuleListItem[]; total: number; success: boolean }> {
  await waitTime();
  const { current = 1, pageSize = 10, name } = params;

  let dataSource = [...tableListDataSource];

  // 排序
  if (Object.keys(sort).length > 0) {
    dataSource = dataSource.sort((prev, next) => {
      let sortNumber = 0;
      (Object.keys(sort) as Array<keyof API.RuleListItem>).forEach((key) => {
        const nextSort = next?.[key] as number;
        const preSort = prev?.[key] as number;
        if (sort[key] === 'descend') {
          if (preSort - nextSort > 0) {
            sortNumber += -1;
          } else {
            sortNumber += 1;
          }
          return;
        }
        if (preSort - nextSort > 0) {
          sortNumber += 1;
        } else {
          sortNumber += -1;
        }
      });
      return sortNumber;
    });
  }

  // 过滤
  if (Object.keys(filter).length > 0) {
    dataSource = dataSource.filter((item) => {
      return (Object.keys(filter) as Array<keyof API.RuleListItem>).some((key) => {
        if (!filter[key]) {
          return true;
        }
        if (filter[key].includes(`${item[key]}`)) {
          return true;
        }
        return false;
      });
    });
  }

  // 名称模糊查询
  if (name) {
    dataSource = dataSource.filter((data) => data?.name?.includes(name));
  }

  const paged = dataSource.slice(
    ((current as number) - 1) * (pageSize as number),
    (current as number) * (pageSize as number),
  );

  return {
    data: paged,
    total: dataSource.length,
    success: true,
  };
}

/**
 * 删除规则。
 */
export async function removeRule(options?: { data?: { key: (string | number)[] } }) {
  const { key } = options?.data ?? {};
  if (key) {
    tableListDataSource = tableListDataSource.filter(
      (item) => !key.includes(item.key),
    );
  }
  return { success: true };
}

/**
 * 新增规则。
 */
export async function addRule(options?: { name?: string; desc?: string }) {
  const { name, desc } = options ?? {};
  const i = Math.ceil(Math.random() * 10000);
  const newRule: API.RuleListItem = {
    key: tableListDataSource.length,
    href: 'https://ant.design',
    avatar: [
      'https://gw.alipayobjects.com/zos/rmsportal/eeHMaZBwmTvLdIwMfBpg.png',
      'https://gw.alipayobjects.com/zos/rmsportal/udxAbMEhpwthVVcjLXik.png',
    ][i % 2],
    name,
    owner: '曲丽丽',
    desc,
    callNo: Math.floor(Math.random() * 1000),
    status: Math.floor(Math.random() * 10) % 2,
    updatedAt: dayjs().format('YYYY-MM-DD'),
    createdAt: dayjs().format('YYYY-MM-DD'),
    progress: Math.ceil(Math.random() * 100),
  };
  tableListDataSource.unshift(newRule);
  return newRule;
}

/**
 * 更新规则。
 */
export async function updateRule(options?: {
  key?: number;
  name?: string;
  desc?: string;
}) {
  const { key, desc, name } = options ?? {};
  let newRule = {};
  tableListDataSource = tableListDataSource.map((item) => {
    if (item.key === key) {
      newRule = { ...item, desc, name };
      return { ...item, desc, name };
    }
    return item;
  });
  return newRule;
}
