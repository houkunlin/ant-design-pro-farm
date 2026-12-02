import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

export const Route = createFileRoute('/_pro_layout/result/fail')({
  staticData: {
    name: 'fail',
    icon: 'closeCircle',
    order: 1,
  },
  component: lazy(() => import('@/pages/result/fail.tsx')),
});
