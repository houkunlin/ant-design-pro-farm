import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute('/_pro_layout/list/')({
  beforeLoad: () => {
    throw redirect({ to: '/list/table-list' });
  },
});
