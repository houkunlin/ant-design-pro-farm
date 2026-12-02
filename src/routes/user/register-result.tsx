import { createFileRoute } from '@tanstack/react-router'
import { lazy } from "react";

export const Route = createFileRoute('/user/register-result')({
  staticData: {
    hideInMenu: true,
  },
  validateSearch: (search: Record<string, unknown>) => ({
    account: typeof search.account === 'string' ? search.account : undefined,
  }),
  component: lazy(() => import('@/pages/user/register-result/index.tsx')),
})
