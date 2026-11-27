import { setFeedback } from '@/utils/feedback';
import { App } from 'antd';
import { useEffect } from 'react';

/**
 * 将 antd App 的 message/notification 实例注入到非 React 代码中。
 *
 * 用于 TanStack Query 的全局错误处理，避免直接使用 antd 静态 message。
 */
export default function AntdFeedback() {
  const { message, notification } = App.useApp();

  useEffect(() => {
    setFeedback({ message, notification });
    return () => setFeedback(null);
  }, [message, notification]);

  return null;
}
