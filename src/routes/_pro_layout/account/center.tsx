import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

export const Route = createFileRoute('/_pro_layout/account/center')({
  staticData: {
    name: 'center',
    icon: 'user',
    order: 0,
  },
  component: lazy(() => import('@/pages/account/center/index.tsx')),
});
