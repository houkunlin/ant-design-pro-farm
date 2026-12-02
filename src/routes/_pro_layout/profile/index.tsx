import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute('/_pro_layout/profile/')({
  beforeLoad: () => {
    throw redirect({ to: '/profile/basic' });
  },
});
