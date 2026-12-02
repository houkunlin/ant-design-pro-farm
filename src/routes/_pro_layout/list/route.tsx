import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute('/_pro_layout/list')({
  staticData: {
    name: 'list',
    icon: 'table',
    order: 4,
  },
});
