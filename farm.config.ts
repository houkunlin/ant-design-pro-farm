import { defineConfig, type JsPlugin } from '@farmfe/core';
import farmLessPlugin from '@farmfe/js-plugin-less';
import farmPostcssPlugin from '@farmfe/js-plugin-postcss';
import reactPlugin from '@farmfe/plugin-react';
import sassPlugin from '@farmfe/plugin-sass';
import stripPlugin from '@farmfe/plugin-strip';
import svgrPlugin from '@farmfe/plugin-svgr';
import { tanstackRouter } from '@tanstack/router-plugin/vite';
import * as path from 'node:path';
import appConfig from './config/config';

const isDev = process.env.NODE_ENV === 'development';
const isProd = process.env.NODE_ENV === 'production';

/**
 * 生产构建完成后，清理未被引用的 devtools 孤儿 chunk。
 *
 * Devtools 仅在开发环境通过动态 import 加载，生产条件为 false，
 * 但构建器仍会为动态 import 生成 chunk，这里在 finalizeResources
 * 阶段从资源表中移除，使其不会写入产物。
 */
function cleanDevtoolsChunks(): JsPlugin {
  return {
    name: 'farm-clean-devtools-chunks',
    finalizeResources: {
      executor: (param) => {
        if (!isProd) return param.resourcesMap;
        for (const key of Object.keys(param.resourcesMap)) {
          const resource = param.resourcesMap[key];
          if (/Devtools|TanStackRouterDevtools/i.test(resource.name)) {
            delete param.resourcesMap[key];
          }
        }
        return param.resourcesMap;
      },
    },
  };
}

/**
 * 用 config/config.ts 的配置替换 html 中的 %KEY% 占位符，使文档标题等
 * 元信息与应用配置保持单一来源（对齐官方 ant-design-pro 的 title 约定）。
 *
 * 注：Farm 2.x 不原生支持 html 模板变量（实测 `<%= %>` 会被 html 转义为
 * `&lt;=...` 原样输出），这里用不受转义影响的 %KEY% 占位符 + 插件注入。
 */
function applyHtmlTemplate(): JsPlugin {
  return {
    name: 'farm-html-template',
    transformHtml: {
      order: 2,
      executor: ({ htmlResource }) => {
        const html = new TextDecoder().decode(new Uint8Array(htmlResource.bytes));
        // 模板变量：html 里写 %TITLE% 即会被替换为 config/config.ts 的 title
        const templateVars: Record<string, string> = {
          TITLE: appConfig.title,
        };
        const newHtml = Object.entries(templateVars).reduce(
          (acc, [key, value]) => acc.replaceAll(`%${key}%`, value),
          html,
        );
        return {
          ...htmlResource,
          bytes: Array.from(new TextEncoder().encode(newHtml)),
        };
      },
    },
  };
}

export default defineConfig({
  compilation: {
    input: {
      // 可以配置相对或者绝对路径
      index: './src/index.html',
    },
    output: {
      path: 'dist',
      // publicPath: isProd ? 'https://cdn.com' : '/',
      publicPath: isProd ? appConfig.publicPath : './',
      targetEnv: 'browser',
      filename: 'assets/[name]_[hash].[ext]',
      assetsFilename: 'static/[name].[ext]',
    },
    resolve: {
      alias: {
        '@/': path.join(process.cwd(), 'src'),
      },
    },
    sourcemap: isDev ? 'inline' : false,
    // 开发环境关闭懒编译：启动时一次性全量编译所有页面，之后所有页面首次
    // 访问即时加载（代价是启动时间变长，热缓存重启约 30-40s）。
    // 默认开启时页面在首次访问时才编译，单页首次加载需要 5-10s。
    lazyCompilation: false,
    runtime: {
      isolate: true,
    },
    // 编译期全局常量，源码中声明于 src/utils/typings.d.ts
    define: {
      SYSTEM_CONTEXT_PATH: JSON.stringify(process.env.SYSTEM_CONTEXT_PATH ?? ''),
      // 与上方 output.publicPath 保持同一取值来源，运行时用它拼接静态资源路径
      PUBLIC_PATH: JSON.stringify(isProd ? appConfig.publicPath : '/'),
    },
  },
  // Dev Server 相关配置
  server: {
    port: appConfig.devServer.port,
    proxy: isDev ? appConfig.devServer.proxy : {},
  },
  // 配置环境变量加载路径
  envDir: 'env',
  // 插件配置
  plugins: [
    reactPlugin({
      refresh: isDev,
      development: isDev,
      runtime: 'automatic',
    }),
    // @farmfe/plugin-sass 的 d.ts 仅声明了 additionalData，但运行时 Rust 插件
    // 实际支持 sourceMap/style 等更多选项（与字符串数组写法透传同一对象），这里做类型断言
    sassPlugin({
      // 生成 source map，方便调试 Sass → CSS 的编译映射
      sourceMap: true,
      // 在 source map 中包含源文件内容，提高调试可读性
      sourceMapIncludeSources: true,
      // 警告信息仅包含 ASCII 字符，适合终端显示
      alertAscii: true,
      // 警告使用 ANSI 颜色加亮，可提高可读性
      alertColor: true,
      // 在输出 CSS 中加入 @charset "UTF-8" 声明，确保编码兼容
      charset: true,
      // 静默 Sass 依赖库中的警告，仅输出我们源码的警告
      quietDeps: true,
      // 控制编译过程日志的详细程度（false 表示简洁输出）
      verbose: true,
      // CSS 输出风格：'expanded'（可读，多行）或 'compressed'（压缩成一行）
      style: isDev ? 'expanded' : 'compressed',
    } as unknown as Parameters<typeof sassPlugin>[0]),
    // 仅生产构建启用：移除 debugger 语句与 console.* / assert.* 调用
    ...(isProd
      ? [
          stripPlugin({
            functions: ['console.*', 'assert.*'],
            debugger: true,
          }),
        ]
      : []),
    farmLessPlugin({}),
    // 生产构建后清理 devtools 孤儿 chunk
    cleanDevtoolsChunks(),
    // html %KEY% 占位符注入（title 等元信息来自 config/config.ts）
    applyHtmlTemplate(),
    // PostCSS 处理：自动读取根目录 postcss.config.mjs（autoprefixer 等）
    farmPostcssPlugin(),
    // 集成 svgr，将 SVG 文件转换为 React 组件。
    //
    // 注意：这里使用 Rust 原生版 @farmfe/plugin-svgr 而非 JS 版
    // @farmfe/js-plugin-svgr，原因是两者与 plugin-strip 的兼容性不同：
    // - @farmfe/plugin-svgr（Rust）：与 strip 兼容，构建正常；性能更好，
    //   但只支持 include/exclude glob 与 defaultClass/defaultStyle，
    //   无法自定义 svgr 转换行为（icon、titleProp、removeViewBox 等 svgrOptions）；
    // - @farmfe/js-plugin-svgr（JS，内部走 @svgr/core）：支持 svgrOptions 完整
    //   自定义转换，但与本项目的 @farmfe/plugin-strip 同时启用时，会触发 SWC
    //   source map 处理中文（多字节字符）的字节边界 panic 导致构建崩溃
    //   （Farm 2.0.1 的 swc_common 21.0.2 bug）。
    // 若后续不再使用 strip 或 Farm 修复该 bug，可换回 JS 版。
    svgrPlugin({
      include: ['src/**/*.svg'],
    }),
    // '@farmfe/plugin-react-components',
    // AutoImport({
    //   /** 选项在此 */
    // }),
  ],
  vitePlugins: [
    tanstackRouter({
      target: 'react',
      routesDirectory: 'src/routes',
      // 在开发环境下 autoCodeSplitting: true 会无法加载页面，但是 build 后就正常了
      autoCodeSplitting: isProd,
    }),
  ],
});
