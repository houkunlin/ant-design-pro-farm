import type { IconKeyType } from '@/components/Icon/types';
import type { FileRoutesByTo } from '@/routeTree.gen';
import type { Route } from '@ant-design/pro-components/es/layout/typing.js';
import type { FileRoutesByPath } from '@tanstack/react-router';
import type React from 'react';

/**
 * 菜单类型
 */
export type IMenu = Omit<Route, 'path' | 'icon' | 'children'> & {
  /**
   * 访问路径
   */
  path: keyof FileRoutesByPath | keyof FileRoutesByTo | string;
  /**
   * 菜单图标
   */
  icon?: React.ReactNode | IconKeyType | string;
  /**
   * 子菜单
   */
  children?: IMenu[];
  /** 菜单排序，数字越小越靠前 */
  order?: number;
  /**
   * 菜单权限标识，无权限时不展示该菜单
   *
   * @see https://umijs.org/docs/max/layout-menu#xxxrender
   */
  access?: string;
  /**
   * 不显示顶栏
   *
   * @see https://umijs.org/docs/max/layout-menu#xxxrender
   */
  headerRender?: boolean;
  /**
   * 不显示页脚
   *
   * @see https://umijs.org/docs/max/layout-menu#xxxrender
   */
  footerRender?: boolean;
  /**
   * 不显示菜单
   *
   * @see https://umijs.org/docs/max/layout-menu#xxxrender
   */
  menuRender?: boolean;
  /**
   * 不显示菜单的 title 和 logo
   *
   * @see https://umijs.org/docs/max/layout-menu#xxxrender
   */
  menuHeaderRender?: boolean;
};

/**
 * 定义单个菜单配置
 * @param menu 菜单
 */
export function defineMenu(menu: IMenu) {
  return menu;
}

/**
 * 定义多个菜单配置
 * @param menus 菜单
 */
export function defineMenus(menus: IMenu[]) {
  return menus;
}
