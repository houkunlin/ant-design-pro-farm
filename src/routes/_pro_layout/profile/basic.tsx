import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

export const Route = createFileRoute('/_pro_layout/profile/basic')({
  staticData: {
    name: 'basic',
    icon: 'idcard',
    order: 0,
  },
  component: lazy(() => import('@/pages/profile/basic/index.tsx')),
});
