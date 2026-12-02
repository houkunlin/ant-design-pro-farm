import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute('/_pro_layout/profile')({
  staticData: {
    name: 'profile',
    icon: 'profile',
    order: 5,
  },
});
