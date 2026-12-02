import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute('/_pro_layout/dashboard/')({
  beforeLoad: () => {
    throw redirect({ to: '/dashboard/analysis' });
  },
});
