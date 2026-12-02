import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute('/_pro_layout/form/')({
  beforeLoad: () => {
    throw redirect({ to: '/form/basic-form' });
  },
});
