import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

export const Route = createFileRoute('/_pro_layout/')({
  staticData: {
    name: 'home',
    icon: 'home',
    order: 0,
    // 示例：只有拥有 admin 权限的用户才显示该菜单
    access: 'admin',
  },
  component: lazy(() => import('@/pages/EmptyPage.tsx')),
});
