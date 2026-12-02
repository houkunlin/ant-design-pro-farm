import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

export const Route = createFileRoute('/_pro_layout/exception/500')({
  staticData: {
    name: '500',
    icon: 'bug',
    order: 2,
  },
  component: lazy(() => import('@/pages/exception/500.tsx')),
});
