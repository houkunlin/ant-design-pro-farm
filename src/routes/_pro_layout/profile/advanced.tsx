import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

export const Route = createFileRoute('/_pro_layout/profile/advanced')({
  staticData: {
    name: 'advanced',
    icon: 'crown',
    order: 1,
  },
  component: lazy(() => import('@/pages/profile/advanced/index.tsx')),
});
