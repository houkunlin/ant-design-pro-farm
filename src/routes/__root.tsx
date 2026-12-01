import AntdFeedback from "@/components/AntdFeedback";
import type { RouteContextType } from "@/config";
import { createRootRouteWithContext, HeadContent, Link, Outlet } from '@tanstack/react-router'
import { App, Button, Result, Space } from "antd";
import { lazy, Suspense, useEffect, useState } from "react";

const Devtools = process.env.NODE_ENV === 'development'
  ? lazy(() => import('@/components/Devtools'))
  : null;

export const Route = createRootRouteWithContext<RouteContextType>()({
  component: RootLayout,
  errorComponent: RootErrorComponent,
});

function RootLayout() {
  // devtools 延迟挂载：首屏无需编译 router/query devtools 两大模块，
  // 页面挂载 2 秒后再加载，避免拖慢首次访问（Farm 懒编译下这些模块单次编译耗时 8-10s）
  const [showDevtools, setShowDevtools] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setShowDevtools(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return <>
    <HeadContent />
    <App>
      <AntdFeedback />
      <Outlet />
    </App>
    {Devtools && showDevtools && (
      <Suspense fallback={null}>
        <Devtools />
      </Suspense>
    )}
  </>
}

function RootErrorComponent(props: { error: any; reset: Function } & any) {
  const { error, reset } = props;
  console.log('RootErrorComponent', props)
  return <Result
    status="error"
    title={error.name}
    subTitle={<>
      <span>{error.message}</span>
      <pre style={{
        textAlign: 'left',
        fontSize: '1em',
        border: '1px solid red',
        borderRadius: '.25rem',
        padding: '.3rem',
        color: 'red',
        overflow: 'auto',
      }}><code>{error.stack}</code></pre>
    </>}
    extra={<Space>
      <Link to={'/'}><Button type={'primary'}>返回首页</Button></Link>
      <Button type={'default'} onClick={reset}>重置</Button>
    </Space>}
  />
}
