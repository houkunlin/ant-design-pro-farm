import { afterEach, describe, expect, it, vi } from 'vitest';
import { getErrorMessage, setFeedback, showError } from './feedback';

describe('getErrorMessage', () => {
  it('返回 Error 的 message', () => {
    expect(getErrorMessage(new Error('boom'))).toBe('boom');
  });

  it('字符串原样返回', () => {
    expect(getErrorMessage('failed')).toBe('failed');
  });

  it('未知类型返回默认文案', () => {
    expect(getErrorMessage({})).toBe('请求失败，请稍后重试');
  });

  it('支持自定义兜底文案', () => {
    expect(getErrorMessage(undefined, '自定义错误')).toBe('自定义错误');
  });
});

describe('showError', () => {
  afterEach(() => {
    setFeedback(null);
  });

  it('优先使用注入的 antd message 实例', () => {
    const error = vi.fn();
    setFeedback({
      message: { error } as never,
      notification: {} as never,
    });

    showError('请求失败');

    expect(error).toHaveBeenCalledWith('请求失败');
  });
});
