import { describe, expect, it } from 'vitest';
import { buildMenuFromRoutes } from '../../config/menu';
import { routeTree } from '../routeTree.gen';

describe('菜单从路由树生成', () => {
  it('生成分组菜单结构', () => {
    const menus = buildMenuFromRoutes(routeTree.children);
    // 顶级菜单：welcome、admin、dashboard、form、list、profile、result、exception、account
    const topNames = menus.map((m) => m.name);
    expect(topNames).toContain('welcome');
    expect(topNames).toContain('admin');
    expect(topNames).toContain('dashboard');
    expect(topNames).toContain('form');
    expect(topNames).toContain('list');
    expect(topNames).toContain('profile');
    expect(topNames).toContain('result');
    expect(topNames).toContain('exception');
    expect(topNames).toContain('account');
  });

  it('dashboard 分组包含 analysis/monitor/workplace 且路径完整', () => {
    const menus = buildMenuFromRoutes(routeTree.children);
    const dashboard = menus.find((m) => m.name === 'dashboard');
    expect(dashboard?.children?.map((c) => c.name)).toEqual([
      'analysis',
      'monitor',
      'workplace',
    ]);
    // 关键回归：子菜单 path 必须带父级前缀，否则点击失效
    expect(dashboard?.children?.map((c) => c.path)).toEqual([
      '/dashboard/analysis',
      '/dashboard/monitor',
      '/dashboard/workplace',
    ]);
  });

  it('list/search 三级菜单路径完整', () => {
    const menus = buildMenuFromRoutes(routeTree.children);
    const list = menus.find((m) => m.name === 'list');
    const search = list?.children?.find((c) => c.name === 'search-list');
    expect(search?.children?.map((c) => c.path)).toEqual([
      '/list/search/articles',
      '/list/search/projects',
      '/list/search/applications',
    ]);
  });

  it('隐藏页不在菜单中', () => {
    const menus = buildMenuFromRoutes(routeTree.children);
    const names = JSON.stringify(menus);
    expect(names).not.toContain('register');
    expect(names).not.toContain('login');
  });

  it('admin 菜单带 access 权限', () => {
    const menus = buildMenuFromRoutes(routeTree.children);
    const admin = menus.find((m) => m.name === 'admin');
    expect(admin?.access).toBe('admin');
  });
});
