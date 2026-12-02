import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute('/_pro_layout/dashboard')({
  staticData: {
    name: 'dashboard',
    icon: 'dashboard',
    order: 2,
  },
});
