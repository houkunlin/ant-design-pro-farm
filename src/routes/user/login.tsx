import { createFileRoute } from '@tanstack/react-router'
import { lazy } from "react";

export const Route = createFileRoute('/user/login')({
  staticData: {
    hideInMenu: true,
  },
  // 登录页可携带 redirect 参数，登录成功后跳回原页面
  validateSearch: (search: Record<string, unknown>) => ({
    redirect: typeof search.redirect === 'string' ? search.redirect : undefined,
  }),
  component: lazy(() => import('@/pages/user/login.tsx')),
})
