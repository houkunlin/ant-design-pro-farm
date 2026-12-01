import { createFileRoute, redirect } from "@tanstack/react-router";
import Layout from "@/layouts/layout.tsx";

export const Route = createFileRoute('/_pro_layout')({
  beforeLoad: ({ context, location }) => {
    // 登录守卫：未登录访问受保护页面时重定向到登录页，并携带来源地址
    const { initialState } = context;
    if (!initialState?.currentUser?.id) {
      throw redirect({
        to: '/user/login',
        search: {
          redirect: location.pathname + location.searchStr,
        },
      });
    }
  },
  component: Layout,
})
