import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

export const Route = createFileRoute('/_pro_layout/list/search/applications')({
  staticData: {
    name: 'applications',
    icon: 'appstore',
    order: 2,
  },
  component: lazy(() => import('@/pages/list/search/applications/index.tsx')),
});
