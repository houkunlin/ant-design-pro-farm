import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';

/**
 * 开发环境调试工具
 *
 * 只通过动态 import 在开发环境加载，避免生产包首屏引入 devtools 代码。
 */
export default function Devtools() {
  return (
    <>
      <TanStackRouterDevtools />
      <ReactQueryDevtools initialIsOpen={false} />
    </>
  );
}
