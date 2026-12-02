import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute('/_pro_layout/exception/')({
  beforeLoad: () => {
    throw redirect({ to: '/exception/403' });
  },
});
