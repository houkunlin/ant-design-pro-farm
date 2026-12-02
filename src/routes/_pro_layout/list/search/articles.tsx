import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

export const Route = createFileRoute('/_pro_layout/list/search/articles')({
  staticData: {
    name: 'articles',
    icon: 'read',
    order: 0,
  },
  component: lazy(() => import('@/pages/list/search/articles/index.tsx')),
});
