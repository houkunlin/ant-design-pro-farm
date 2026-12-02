import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute('/_pro_layout/list/search/')({
  beforeLoad: () => {
    throw redirect({ to: '/list/search/articles' });
  },
});
