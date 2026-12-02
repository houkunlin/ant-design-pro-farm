import type { AnyRoute } from '@tanstack/react-router';
import type { IMenu } from './menu-types';

/**
 * 路由菜单元数据。
 *
 * 在 createFileRoute 的 staticData 中配置，菜单会从路由树自动生成。
 */
export type RouteStaticData = {
  name?: string;
  icon?: IMenu['icon'];
  order?: number;
  hideInMenu?: boolean;
  /**
   * 菜单权限标识，无权限时不展示该菜单。
   *
   * 由 src/access.ts 的 check(key) 判定，例如 'admin'。
   */
  access?: string;
};

function joinRoutePath(parentPath: string, routePath?: string) {
  if (!routePath) {
    return parentPath;
  }
  // TanStack 文件路由中子路由的 options.path 是相对父级且带前导斜杠的路径
  // （如父 /dashboard 下的子路由 path 为 '/analysis'），
  // 必须拼接父路径才能得到完整的菜单跳转地址（/dashboard/analysis）。
  return `${parentPath}${routePath}`.replace(/\/+/g, '/');
}

function buildMenuItems(routes: readonly AnyRoute[], parentPath = ''): IMenu[] {
  const items: IMenu[] = [];

  for (const route of routes) {
    const staticData = (route.options?.staticData ?? {}) as RouteStaticData;
    const routePath = (route.options as { path?: string } | undefined)?.path;
    const fullPath = joinRoutePath(parentPath, routePath);
    const children = buildMenuItems(route.children ?? [], fullPath);

    if (staticData.hideInMenu) {
      continue;
    }

    if (!staticData.name) {
      // 无菜单名的布局路由/重定向路由，子菜单上提
      items.push(...children);
      continue;
    }

    items.push({
      path: fullPath || '/',
      name: staticData.name,
      icon: staticData.icon,
      order: staticData.order,
      access: staticData.access,
      children: children.length > 0 ? children : undefined,
    });
  }

  return items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

type RouteCollection = readonly AnyRoute[] | object | undefined;

function normalizeRoutes(routes: RouteCollection): readonly AnyRoute[] {
  if (!routes) {
    return [];
  }
  return Array.isArray(routes) ? routes : (Object.values(routes) as AnyRoute[]);
}

/**
 * 从 TanStack Router 的路由树生成 ProLayout 菜单。
 */
export function buildMenuFromRoutes(routes: RouteCollection): IMenu[] {
  return buildMenuItems(normalizeRoutes(routes));
}
