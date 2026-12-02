import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

export const Route = createFileRoute('/_pro_layout/list/card-list')({
  staticData: {
    name: 'card-list',
    icon: 'creditCard',
    order: 3,
  },
  component: lazy(() => import('@/pages/list/card-list/index.tsx')),
});
