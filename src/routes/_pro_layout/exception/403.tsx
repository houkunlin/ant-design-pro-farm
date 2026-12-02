import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

export const Route = createFileRoute('/_pro_layout/exception/403')({
  staticData: {
    name: '403',
    icon: 'stop',
    order: 0,
  },
  component: lazy(() => import('@/pages/exception/403.tsx')),
});
