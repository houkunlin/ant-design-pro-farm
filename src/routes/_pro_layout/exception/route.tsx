import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute('/_pro_layout/exception')({
  staticData: {
    name: 'exception',
    icon: 'warning',
    order: 7,
  },
});
