import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute('/_pro_layout/account/')({
  beforeLoad: () => {
    throw redirect({ to: '/account/center' });
  },
});
