import { fakeList } from '../mock';

export type BasicListItemDataType = {
  id: string;
  owner?: string;
  title?: string;
  avatar?: string;
  cover?: string;
  status?: 'active' | 'exception' | 'normal';
  percent?: number;
  logo?: string;
  href?: string;
  updatedAt?: number;
  createdAt?: number;
  subDescription?: string;
  description?: string;
  activeUser?: number;
  newUser?: number;
  star?: number;
  like?: number;
  message?: number;
  content?: string;
  members?: { avatar: string; name: string; id: string }[];
};

type ParamsType = {
  count?: number;
  owner?: string | string[];
} & Partial<Omit<BasicListItemDataType, 'owner'>>;

let sourceData: BasicListItemDataType[] = [];

export async function queryFakeList(
  params: ParamsType,
): Promise<{ data: { list: BasicListItemDataType[] } }> {
  const count = Number(params.count) * 1 || 20;
  const result = fakeList(count) as BasicListItemDataType[];
  sourceData = result;
  return {
    data: {
      list: result,
    },
  };
}

export async function removeFakeList(
  params: ParamsType,
): Promise<{ data: { list: BasicListItemDataType[] } }> {
  const { id } = params;
  let result = sourceData || [];
  result = result.filter((item) => item.id !== id);
  sourceData = result;
  return {
    data: {
      list: result,
    },
  };
}

export async function addFakeList(
  params: ParamsType,
): Promise<{ data: { list: BasicListItemDataType[] } }> {
  const result = sourceData || [];
  result.unshift({
    ...params,
    id: `fake-list-${result.length}`,
    createdAt: Date.now(),
  } as BasicListItemDataType);
  sourceData = result;
  return {
    data: {
      list: result,
    },
  };
}

export async function updateFakeList(
  params: ParamsType,
): Promise<{ data: { list: BasicListItemDataType[] } }> {
  const { id } = params;
  const result = (sourceData || []).map((item) => {
    if (item.id === id) {
      return { ...item, ...params } as BasicListItemDataType;
    }
    return item;
  });
  sourceData = result;
  return {
    data: {
      list: result,
    },
  };
}
