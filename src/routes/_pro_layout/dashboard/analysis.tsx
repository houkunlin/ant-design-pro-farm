import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

export const Route = createFileRoute('/_pro_layout/dashboard/analysis')({
  staticData: {
    name: 'analysis',
    icon: 'barChart',
    order: 0,
  },
  component: lazy(() => import('@/pages/dashboard/analysis/index.tsx')),
});
