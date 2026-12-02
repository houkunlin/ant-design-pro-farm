import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

export const Route = createFileRoute('/_pro_layout/account/settings')({
  staticData: {
    name: 'settings',
    icon: 'setting',
    order: 1,
  },
  component: lazy(() => import('@/pages/account/settings/index.tsx')),
});
