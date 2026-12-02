import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

export const Route = createFileRoute('/_pro_layout/exception/404')({
  staticData: {
    name: '404',
    icon: 'warning',
    order: 1,
  },
  component: lazy(() => import('@/pages/exception/404.tsx')),
});
