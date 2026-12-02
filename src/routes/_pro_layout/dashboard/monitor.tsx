import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

export const Route = createFileRoute('/_pro_layout/dashboard/monitor')({
  staticData: {
    name: 'monitor',
    icon: 'monitor',
    order: 1,
  },
  component: lazy(() => import('@/pages/dashboard/monitor/index.tsx')),
});
