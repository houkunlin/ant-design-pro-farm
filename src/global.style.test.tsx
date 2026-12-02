import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import GlobalStyles from './global.style';

function getInjectedCss(): string {
  return Array.from(document.head.querySelectorAll('style'))
    .map((style) => style.textContent ?? '')
    .join('\n');
}

describe('global.style.tsx 全局样式注入', () => {
  it('渲染 GlobalStyles 后注入 colorWeak 全局选择器', () => {
    render(<GlobalStyles />);
    const injected = getInjectedCss();
    expect(injected).toMatch(/\.colorWeak/);
  });

  it('注入布局撑满与 sider 固定全局选择器', () => {
    render(<GlobalStyles />);
    const injected = getInjectedCss();
    expect(injected).toMatch(/\.ant-layout/);
    expect(injected).toMatch(/\.ant-pro-sider/);
  });

  it('注入 body 字体平滑与列表样式重置', () => {
    render(<GlobalStyles />);
    const injected = getInjectedCss();
    expect(injected).toMatch(/font-smoothing/);
    expect(injected).toMatch(/list-style/);
  });

  it('注入 html/body/#root 高度与字体', () => {
    render(<GlobalStyles />);
    const injected = getInjectedCss();
    expect(injected).toMatch(/height:\s*100%/);
    expect(injected).toMatch(/font-family/);
  });
});
