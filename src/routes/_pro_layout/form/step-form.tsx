import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

export const Route = createFileRoute('/_pro_layout/form/step-form')({
  staticData: {
    name: 'step-form',
    icon: 'orderedList',
    order: 1,
  },
  component: lazy(() => import('@/pages/form/step-form/index.tsx')),
});
