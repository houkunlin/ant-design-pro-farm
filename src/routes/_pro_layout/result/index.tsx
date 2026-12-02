import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute('/_pro_layout/result/')({
  beforeLoad: () => {
    throw redirect({ to: '/result/success' });
  },
});
