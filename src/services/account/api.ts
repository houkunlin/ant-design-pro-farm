import { getCityOptions, provinceOptions, type GeographicOption } from '@/utils/chinaDivision';
import { defaultUser, fakeList, titles, avatars, desc } from '../mock';
import { waitTime } from '../mock';

export type CurrentUser = {
  name?: string;
  avatar?: string;
  userid?: string;
  email?: string;
  signature?: string;
  title?: string;
  group?: string;
  tags?: { key: string; label: string }[];
  notifyCount?: number;
  unreadCount?: number;
  country?: string;
  geographic?: {
    province?: GeographicOption;
    city?: GeographicOption;
  };
  address?: string;
  phone?: string;
  notice?: {
    id: string;
    title: string;
    logo: string;
    description: string;
    updatedAt: Date | string;
    member?: string;
    href?: string;
    memberLink?: string;
  }[];
};

export type ListItemDataType = ReturnType<typeof fakeList>[number];

function getProjectNotice() {
  return titles.slice(0, 6).map((title, i) => ({
    id: `xxx${i + 1}`,
    title,
    logo: avatars[i],
    description: desc[i % desc.length],
    updatedAt: i % 2 === 0 ? new Date() : new Date('2017-07-24'),
    member: [
      '科学搬砖组',
      '全组都是吴彦祖',
      '中二少女团',
      '程序员日常',
      '高逼格设计天团',
      '骗你来学计算机',
    ][i],
    href: '',
    memberLink: '',
  }));
}

/**
 * 查询个人中心当前用户（mock：defaultUser + 项目通知）。
 */
export async function queryCurrent(): Promise<{ data: CurrentUser }> {
  await waitTime();
  return {
    data: {
      ...defaultUser,
      notice: getProjectNotice(),
    },
  };
}

/**
 * 查询个人中心动态列表（mock）。
 */
export async function queryFakeList(params: {
  count: number;
}): Promise<{ data: { list: ListItemDataType[] } }> {
  await waitTime();
  const count = Number(params.count) * 1 || 5;
  const result = fakeList(count);
  return {
    data: {
      list: result,
    },
  };
}

/**
 * 查询账户设置当前用户（mock：defaultUser）。
 */
export async function querySettingCurrentUser(): Promise<{ data: CurrentUser }> {
  await waitTime();
  return {
    data: defaultUser,
  };
}

/**
 * 查询省份列表。
 */
export async function queryProvince(): Promise<GeographicOption[]> {
  await waitTime();
  return provinceOptions;
}

/**
 * 查询城市列表。
 */
export async function queryCity(
  province: string,
): Promise<GeographicOption[]> {
  await waitTime();
  const key = Array.isArray(province) ? province[0] : province;
  return getCityOptions(key);
}
