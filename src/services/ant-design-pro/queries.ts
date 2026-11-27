import { queryOptions } from '@tanstack/react-query';
import { currentUser } from './api';

export const currentUserQueryKey = ['currentUser'] as const;

export const currentUserQueryOptions = queryOptions({
  queryKey: currentUserQueryKey,
  queryFn: () => currentUser({ skipErrorHandler: true }),
  staleTime: 5 * 60 * 1000,
  meta: {
    // 启动时获取用户信息失败由 getInitialState 自行处理，避免登录页/未登录场景重复弹错
    silent: true,
  },
});
