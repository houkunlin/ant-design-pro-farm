import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

export const Route = createFileRoute('/_pro_layout/admin')({
  staticData: {
    name: 'admin',
    icon: 'crown',
    order: 1,
    access: 'admin',
  },
  component: lazy(() => import('@/pages/admin.tsx')),
});
