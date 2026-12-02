import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

export const Route = createFileRoute('/_pro_layout/dashboard/workplace')({
  staticData: {
    name: 'workplace',
    icon: 'desktop',
    order: 2,
  },
  component: lazy(() => import('@/pages/dashboard/workplace/index.tsx')),
});
