import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

export const Route = createFileRoute('/_pro_layout/list/search/projects')({
  staticData: {
    name: 'projects',
    icon: 'project',
    order: 1,
  },
  component: lazy(() => import('@/pages/list/search/projects/index.tsx')),
});
