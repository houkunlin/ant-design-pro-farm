import { waitTime } from '../mock';

export type NoticeType = {
  id: string;
  title?: string;
  logo?: string;
  description?: string;
  updatedAt?: Date | string;
  member?: string;
  href?: string;
  memberLink?: string;
};

export type ActivitiesType = {
  id?: string;
  updatedAt?: Date | string;
  user?: {
    name?: string;
    avatar?: string;
  };
  group?: {
    name?: string;
    link?: string;
  };
  project?: {
    name?: string;
    link?: string;
  };
  comment?: {
    name?: string;
    link?: string;
  };
  template?: string;
};

const titles = [
  'Alipay',
  'Angular',
  'Ant Design',
  'Ant Design Pro',
  'Bootstrap',
  'React',
  'Vue',
  'Webpack',
];
const avatars = [
  'https://gw.alipayobjects.com/zos/rmsportal/WdGqmHpayyMjiEhcKoVE.png',
  'https://gw.alipayobjects.com/zos/rmsportal/zOsKZmFRdUtvpqCImOVY.png',
  'https://gw.alipayobjects.com/zos/rmsportal/dURIMkkrRFpPgTuzkwnB.png',
  'https://gw.alipayobjects.com/zos/rmsportal/sfjbOqnsXXJgNCjCzDBL.png',
  'https://gw.alipayobjects.com/zos/rmsportal/siCrBXXhmvTQGWPNLBow.png',
  'https://gw.alipayobjects.com/zos/rmsportal/kZzEzemZyKLKFsojXItE.png',
  'https://gw.alipayobjects.com/zos/rmsportal/ComBAopevLwENQdKWiIn.png',
  'https://gw.alipayobjects.com/zos/rmsportal/nxkuOJlFJuAUhzlMTCEe.png',
];

const avatars2 = [
  'https://gw.alipayobjects.com/zos/rmsportal/BiazfanxmamNRoxxVxka.png',
  'https://gw.alipayobjects.com/zos/rmsportal/cnrhVkzwxjPwAaCfPbdc.png',
  'https://gw.alipayobjects.com/zos/rmsportal/gaOngJwsRYRaVAuXXcmB.png',
  'https://gw.alipayobjects.com/zos/rmsportal/ubnKSIfAJTxIgXOKlciN.png',
  'https://gw.alipayobjects.com/zos/rmsportal/WhxKECPNujWoWEFNdnJE.png',
  'https://gw.alipayobjects.com/zos/rmsportal/jZUIxmJycoymBprLOUbT.png',
];

const getNotice = (): NoticeType[] => [
  {
    id: 'xxx1',
    title: titles[0],
    logo: avatars[0],
    description: '那是一种内在的东西，他们到达不了，也无法触及的',
    updatedAt: new Date(),
    member: '科学搬砖组',
    href: '',
    memberLink: '',
  },
  {
    id: 'xxx2',
    title: titles[1],
    logo: avatars[1],
    description: '希望是一个好东西，也许是最好的，好东西是不会消亡的',
    updatedAt: new Date('2017-07-24'),
    member: '全组都是吴彦祖',
    href: '',
    memberLink: '',
  },
  {
    id: 'xxx3',
    title: titles[2],
    logo: avatars[2],
    description: '城镇中有那么多的酒馆，她却偏偏走进了我的酒馆',
    updatedAt: new Date(),
    member: '中二少女团',
    href: '',
    memberLink: '',
  },
  {
    id: 'xxx4',
    title: titles[3],
    logo: avatars[3],
    description: '那时候我只会想自己想要什么，从不想自己拥有什么',
    updatedAt: new Date('2017-07-23'),
    member: '程序员日常',
    href: '',
    memberLink: '',
  },
  {
    id: 'xxx5',
    title: titles[4],
    logo: avatars[4],
    description: '凛冬将至',
    updatedAt: new Date('2017-07-23'),
    member: '高逼格设计天团',
    href: '',
    memberLink: '',
  },
  {
    id: 'xxx6',
    title: titles[5],
    logo: avatars[5],
    description: '生命就像一盒巧克力，结果往往出人意料',
    updatedAt: new Date('2017-07-23'),
    member: '骗你来学计算机',
    href: '',
    memberLink: '',
  },
];

const getActivities = (): ActivitiesType[] => [
  {
    id: 'trend-1',
    updatedAt: new Date(),
    user: { name: '曲丽丽', avatar: avatars2[0] },
    group: { name: '高逼格设计天团', link: 'https://github.com/' },
    project: { name: '六月迭代', link: 'https://github.com/' },
    template: '在 @{group} 新建项目 @{project}',
  },
  {
    id: 'trend-2',
    updatedAt: new Date(),
    user: { name: '付小小', avatar: avatars2[1] },
    group: { name: '高逼格设计天团', link: 'https://github.com/' },
    project: { name: '六月迭代', link: 'https://github.com/' },
    template: '在 @{group} 新建项目 @{project}',
  },
  {
    id: 'trend-3',
    updatedAt: new Date(),
    user: { name: '林东东', avatar: avatars2[2] },
    group: { name: '中二少女团', link: 'https://github.com/' },
    project: { name: '六月迭代', link: 'https://github.com/' },
    template: '在 @{group} 新建项目 @{project}',
  },
  {
    id: 'trend-4',
    updatedAt: new Date(),
    user: { name: '周星星', avatar: avatars2[4] },
    project: { name: '5 月日常迭代', link: 'https://github.com/' },
    template: '将 @{project} 更新至已发布状态',
  },
  {
    id: 'trend-5',
    updatedAt: new Date(),
    user: { name: '朱偏右', avatar: avatars2[3] },
    project: { name: '工程效能', link: 'https://github.com/' },
    comment: { name: '留言', link: 'https://github.com/' },
    template: '在 @{project} 发布了 @{comment}',
  },
  {
    id: 'trend-6',
    updatedAt: new Date(),
    user: { name: '乐哥', avatar: avatars2[5] },
    group: { name: '程序员日常', link: 'https://github.com/' },
    project: { name: '品牌迭代', link: 'https://github.com/' },
    template: '在 @{group} 新建项目 @{project}',
  },
];

/**
 * 工作台项目通知（mock）。
 */
export async function queryProjectNotice(): Promise<{ data: NoticeType[] }> {
  await waitTime();
  return {
    data: getNotice(),
  };
}

/**
 * 工作台动态（mock）。
 */
export async function queryActivities(): Promise<{ data: ActivitiesType[] }> {
  await waitTime();
  return {
    data: getActivities(),
  };
}
