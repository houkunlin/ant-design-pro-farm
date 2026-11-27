import { showError } from '@/utils/feedback';
import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";

export const queryClient: QueryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => {
      if (query.meta?.silent) {
        return;
      }
      showError(error);
    },
  }),
  mutationCache: new MutationCache({
    onError: (error) => {
      showError(error);
    },
  }),
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      gcTime: 5 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
});

export default queryClient;
