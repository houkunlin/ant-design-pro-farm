import { createFileRoute } from "@tanstack/react-router";
import SearchLayout from "@/pages/list/search/index.tsx";

export const Route = createFileRoute('/_pro_layout/list/search')({
  staticData: {
    name: 'search-list',
    icon: 'search',
    order: 0,
  },
  component: SearchLayout,
});
