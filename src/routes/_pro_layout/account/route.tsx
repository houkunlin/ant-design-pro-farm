import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute('/_pro_layout/account')({
  staticData: {
    name: 'account',
    icon: 'user',
    order: 8,
  },
});
