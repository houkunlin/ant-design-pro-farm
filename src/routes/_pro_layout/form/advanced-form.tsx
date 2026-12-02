import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

export const Route = createFileRoute('/_pro_layout/form/advanced-form')({
  staticData: {
    name: 'advanced-form',
    icon: 'profile',
    order: 2,
  },
  component: lazy(() => import('@/pages/form/advanced-form/index.tsx')),
});
