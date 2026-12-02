import { css, Global } from '@emotion/react';

/**
 * 全局样式，对齐官方 Ant Design Pro 的 global.style.ts 迁移写法。
 *
 * antd-style 的 createStyles 只会生成组件级 hash 类名，无法注入全局选择器，
 * 因此这里使用 antd-style 底层依赖的 emotion 的 Global 组件来注入全局样式。
 * 由 src/routes/__root.tsx 渲染 <GlobalStyles /> 生效。
 */
const globalStyles = css`
  .colorWeak {
    filter: invert(80%);
  }

  .ant-layout {
    min-height: 100vh;
  }

  .ant-pro-sider.ant-layout-sider.ant-pro-sider-fixed {
    left: unset;
  }

  .ant-pro-sider-collapsed .ant-pro-sider-link span:not([role='img']) {
    display: none;
  }

  canvas {
    display: block;
  }

  body {
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  ul,
  ol {
    list-style: none;
  }

  html,
  body,
  #root {
    height: 100%;
    margin: 0;
    padding: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial,
      'Noto Sans', 'Noto Sans SC', sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji',
      'Segoe UI Symbol', 'Noto Color Emoji';
  }

  @media (max-width: 768px) {
    .ant-table {
      width: 100%;
      overflow-x: auto;
    }

    .ant-table-thead > tr > th,
    .ant-table-tbody > tr > td {
      white-space: pre;
    }

    .ant-table-thead > tr > th > span,
    .ant-table-tbody > tr > td > span {
      display: block;
    }
  }
`;

export default function GlobalStyles() {
  return <Global styles={globalStyles} />;
}
