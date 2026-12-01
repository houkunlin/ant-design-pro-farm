import { createFileRoute } from '@tanstack/react-router'
import { lazy } from "react";
import i18n from '@/config/i18n';

export const Route = createFileRoute('/user/login')({
  staticData: {
    hideInMenu: true,
  },
  // 页面标题由 TanStack Router 的 head 统一管理（根路由 HeadContent 输出）
  head: () => ({
    meta: [{ title: i18n.t('menu.login') }],
  }),
  // 登录页可携带 redirect 参数，登录成功后跳回原页面
  validateSearch: (search: Record<string, unknown>) => ({
    redirect: typeof search.redirect === 'string' ? search.redirect : undefined,
  }),
  component: lazy(() => import('@/pages/user/login.tsx')),
})
