import { createFileRoute } from '@tanstack/react-router'
import { lazy } from "react";

export const Route = createFileRoute('/user/register')({
  staticData: {
    hideInMenu: true,
  },
  component: lazy(() => import('@/pages/user/register/index.tsx')),
})
