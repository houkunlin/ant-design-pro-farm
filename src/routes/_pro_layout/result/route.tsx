import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute('/_pro_layout/result')({
  staticData: {
    name: 'result',
    icon: 'checkCircle',
    order: 6,
  },
});
