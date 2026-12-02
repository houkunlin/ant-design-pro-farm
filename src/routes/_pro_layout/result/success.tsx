import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

export const Route = createFileRoute('/_pro_layout/result/success')({
  staticData: {
    name: 'success',
    icon: 'checkCircle',
    order: 0,
  },
  component: lazy(() => import('@/pages/result/success.tsx')),
});
