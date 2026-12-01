import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

export const Route = createFileRoute('/_pro_layout/')({
  staticData: {
    name: 'home',
    icon: 'home',
    order: 0,
  },
  component: lazy(() => import('@/pages/EmptyPage.tsx')),
});
