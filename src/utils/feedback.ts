import type { MessageInstance } from 'antd/es/message/interface';
import type { NotificationInstance } from 'antd/es/notification/interface';

type FeedbackInstance = {
  message: MessageInstance;
  notification: NotificationInstance;
};

let feedback: FeedbackInstance | null = null;

export function setFeedback(instance: FeedbackInstance | null) {
  feedback = instance;
}

export function getErrorMessage(error: unknown, fallback = '请求失败，请稍后重试') {
  if (error instanceof Error) {
    return error.message || fallback;
  }
  if (typeof error === 'string') {
    return error || fallback;
  }
  return fallback;
}

/**
 * 在 React 组件外展示错误提示。
 *
 * antd 6 推荐通过 App.useApp() 获取 message/notification，
 * 这里由 AntdFeedback 组件在应用挂载后注入实例；未挂载时回退到 console。
 */
export function showError(error: unknown, fallback?: string) {
  const message = getErrorMessage(error, fallback);
  if (feedback) {
    feedback.message.error(message);
    return;
  }
  console.error(error);
}
