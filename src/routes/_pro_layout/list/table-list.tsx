import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

export const Route = createFileRoute('/_pro_layout/list/table-list')({
  staticData: {
    name: 'table-list',
    icon: 'table',
    order: 1,
  },
  component: lazy(() => import('@/pages/table-list/index.tsx')),
});
