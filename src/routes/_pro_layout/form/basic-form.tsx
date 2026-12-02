import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

export const Route = createFileRoute('/_pro_layout/form/basic-form')({
  staticData: {
    name: 'basic-form',
    icon: 'form',
    order: 0,
  },
  component: lazy(() => import('@/pages/form/basic-form/index.tsx')),
});
