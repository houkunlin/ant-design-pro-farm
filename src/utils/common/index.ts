import isNil from "@/utils/lodash/isNil";

/**
 * 获取一个锁，防止重复执行。1 秒后自动释放锁。
 * @param lockKey 锁的 key
 * @param fn 执行的函数
 */
export function lockRun(lockKey: string, fn?: () => void) {
  const key = `__LOCK_RUN__${lockKey}`;
  // @ts-ignore
  if (isNil(window[key]) || window[key] === false) {
    // @ts-ignore
    window[key] = true;
    fn?.();
    setTimeout(() => {
      // @ts-ignore
      delete window[key];
    }, 1000);
  }
}
