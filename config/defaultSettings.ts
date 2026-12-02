import type { ProSettings } from '@ant-design/pro-components';
import type { ProTokenType } from "@ant-design/pro-components/provider";

/**
 * @name
 */
const Settings: ProSettings & {
  pwa?: boolean;
  logo?: string;
  token?: ProTokenType['layout'];
} = {
  navTheme: 'light',
  // antd 6 默认主色
  colorPrimary: '#1677ff',
  layout: 'mix',
  contentWidth: 'Fluid',
  fixedHeader: false,
  fixSiderbar: true,
  colorWeak: false,
  title: 'Ant Design Pro',
  pwa: true,
  logo: './logo.svg',
  iconfontUrl: '',
  // mix 布局下启用 splitMenus，顶部展示一级菜单、侧边栏展示二级菜单
  splitMenus: true,
  // 参见ts声明，demo 见文档，通过token 修改样式
  //https://procomponents.ant.design/components/layout#%E9%80%9A%E8%BF%87-token-%E4%BF%AE%E6%94%B9%E6%A0%B7%E5%BC%8F
  // token: {
  //   header: {
  //     colorBgMenuItemSelected: 'rgba(0,0,0,0.04)',
  //     colorTextMenuSelected: 'rgba(0, 0, 0, 0.95)',
  //   },
  //   // pageContainer: {
  //   //   // paddingInlinePageContainerContent: 40,
  //   //   paddingBlockPageContainerContent: 0,
  //   // }
  // },
};

export default Settings;
