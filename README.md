# ant-design-pro-farm

使用 [Farm](https://www.farmfe.org/zh/) 构建编译的 [Ant Design Pro](https://github.com/ant-design/ant-design-pro) 版本，不依赖 umi/max 与 vite，保持官方布局与约定式写法。

## 技术栈

- **构建**：[Farm](https://www.farmfe.org/) + React 19 + TypeScript
- **路由**：[TanStack Router](https://tanstack.com/router)（文件式路由，`src/routes` 约定）
- **数据请求**：[TanStack Query](https://tanstack.com/query)
- **UI**：[antd](https://ant.design/) 6 + [@ant-design/pro-components](https://procomponents.ant.design/) 3
- **状态管理**：zustand
- **国际化**：i18next + react-i18next（内置中/英/日/韩/西/法/葡/孟等多语言）
- **工程化**：oxlint（lint）+ Prettier（format）+ Vitest / Testing Library（test）+ PostCSS

## 环境要求

- Node.js >= 22

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器（默认 http://localhost:9000）
npm run dev

# 生产构建
npm run build

# 预览构建产物
npm run preview
```

## 常用脚本

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动开发服务器（Farm） |
| `npm run build` | 生产构建 |
| `npm run preview` | 预览构建产物 |
| `npm run tsr:generate` | 根据 `src/routes` 重新生成路由树（`src/routeTree.gen.ts`） |
| `npm run typecheck` | TypeScript 类型检查（会先自动生成路由树） |
| `npm run lint` / `npm run lint:fix` | oxlint 代码检查 |
| `npm run format` / `npm run format:check` | Prettier 格式化 |
| `npm test` / `npm run test:watch` | Vitest 单元测试 |

## 目录说明

```
src/
  |- assets/         // 静态资源路径，使用 import 导入
  |- components/     // 自定义组件
  |- config/         // 应用配置（i18n、react-query、antd-locale、菜单生成等）
  |- layouts/        // 页面布局文件（ProLayout）
  |- locales/        // 国际化语言包
  |- models/         // 数据状态（zustand），如 useInitialState、useAccess
  |- pages/          // 页面组件文件
  |- routes/         // 文件式路由定义，路由文件会 import 引入 pages 页面组件
  |- services/       // 请求方法调用
  |- store/          // 预留状态管理目录（暂未使用）
  |- utils/          // 工具类
  |- 404.tsx         // 404 页面组件，在 router.tsx 中使用
  |- access.ts       // 权限控制，同官方 ant-design-pro 的 access.ts
  |- app.tsx         // 运行时配置（getInitialState / layout），同官方 app.tsx
  |- global.less     // 全局样式（含 AlibabaSans 字体、全局字体栈）
  |- global.tsx      // 全局副作用入口（dayjs 插件、PWA service worker）
  |- index.html      // HTML 页面入口，需在 farm.config.ts 中对应配置
  |- index.tsx       // React 入口，在 index.html 中调用
  |- loading.tsx     // 页面加载状态组件，在 router.tsx 中使用
  |- routeTree.gen.ts// tsr generate 自动生成的路由树，勿手动修改
  |- router.tsx      // 应用根组件（TanStack Router + ConfigProvider + QueryClientProvider）
  |- typings.d.ts    // 类型定义
```

## 约定式路由

本项目使用 TanStack Router 的文件式路由：

- 在 `src/routes` 下新建 `*.tsx` 文件即新增一个路由
- 运行 `npm run tsr:generate` 自动生成路由树 `src/routeTree.gen.ts`（`npm run dev` 时会自动监听更新）
- 路由文件的 `staticData` 可声明菜单信息（name / icon / order / hideInMenu / access），由 `src/config/menu.ts` 生成 ProLayout 菜单
- 布局路由通过 `_pro_layout` 目录组织（对应官方 ProLayout 布局）

## 如何增加一个页面

- 在 `src/routes` 下新建一个 tsx 文件
- 运行 `npm run dev` 会自动更新路由配置
- 修改这个 tsx 的组件内容即可

## 与官方 ant-design-pro 的关系

本仓库基于官方 [ant-design-pro](https://github.com/ant-design/ant-design-pro) 改造：

- 使用 Farm 替代 umi/max 与 vite 进行构建编译
- 使用 TanStack Router 替代 umi 约定式路由
- 使用 TanStack Query 替代 umi-request / ahooks 请求方案
- 保持官方布局（mix 布局 + splitMenus 顶部横向菜单）、示例页面、全局样式与国际化写法
