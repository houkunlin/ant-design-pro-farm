import NotFound404 from "@/404.tsx";
import PageLoadingWaiting from '@/components/PageLoadingWaiting';
import { genSearchConfig, queryClient } from '@/config';
import {
  getDayjsLocale,
  getDefaultAntdLocale,
  getDirection,
  loadAntdLocale,
  normalizeLanguage,
} from '@/config/antd-locale';
import Loading from "@/loading.tsx";
import { type InitialStateType, type AccessType, useInitialState } from '@/models';
import { routeTree } from '@/routeTree.gen';
import { enUSIntl, intlMap, ProConfigProvider } from "@ant-design/pro-components";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createHashHistory, createRouter, RouterProvider, } from '@tanstack/react-router';
import { ConfigProvider, theme } from "antd";
import type { Locale } from 'antd/es/locale';
import dayjs from 'dayjs';
// @ts-ignore
import JSONBigNumber from 'json-bignumber';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const history = createHashHistory();

// Create a new router instance
const router = createRouter({
  routeTree,
  history: history,
  context: {
    queryClient: undefined as unknown as QueryClient,
    initialState: undefined as unknown as InitialStateType,
    access: undefined as unknown as AccessType,
  },
  ...genSearchConfig(JSONBigNumber),
});

// Register the router instance for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

/**
 * tanstack/react-router 应用入口
 * @constructor
 */
function TanStackApp() {
  const { initialState, access, loading } = useInitialState();
  const { i18n } = useTranslation();
  const language = normalizeLanguage(i18n.language);
  const [antdLocale, setAntdLocale] = useState<Locale>(() => getDefaultAntdLocale());
  const dayjsLocale = getDayjsLocale(language);
  const direction = getDirection(language);
  const proIntl = intlMap[language as keyof typeof intlMap] ?? enUSIntl;
  const colorWeak = !!initialState?.settings?.colorWeak;

  useEffect(() => {
    let active = true;
    loadAntdLocale(language).then((locale) => {
      if (active) {
        setAntdLocale(locale);
      }
    });
    return () => {
      active = false;
    };
  }, [language]);

  useEffect(() => {
    dayjs.locale(dayjsLocale);
    document.documentElement.lang = language;
    document.documentElement.dir = direction;

    // ProLayout/SettingDrawer 通过全局 g_locale / umi_locale 读取文案，
    // 这里同步 i18n 语言；ProLayout 未内置的语言回退到英文。
    const proLayoutLocale = ['zh-CN', 'zh-TW', 'en-US', 'it-IT', 'ko-KR'].includes(language)
      ? language
      : 'en-US';
    (window as Window & { g_locale?: string }).g_locale = proLayoutLocale;
    window.localStorage.setItem('umi_locale', proLayoutLocale);
  }, [dayjsLocale, direction, language]);

  useEffect(() => {
    document.body.classList.toggle('colorWeak', colorWeak);
    return () => {
      document.body.classList.remove('colorWeak');
    };
  }, [colorWeak]);

  // console.log('TanStackApp return', initialState, access, loading);
  if (loading) {
    // 页面初始化中，数据加载中
    return <>
      <PageLoadingWaiting />
    </>;
  }

  const container = document.getElementById('root') as HTMLElement;
  const isDark = initialState?.settings?.navTheme === 'realDark';
  const colorPrimary = initialState?.settings?.colorPrimary;
  const themeConfig = {
    algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
    ...(colorPrimary
      ? {
        token: {
          colorPrimary: colorPrimary,
          // 对齐官方 ant-design-pro：全局字体使用 AlibabaSans
          fontFamily: 'AlibabaSans, sans-serif',
        },
      }
      : {
        token: {
          fontFamily: 'AlibabaSans, sans-serif',
        },
      }),
  };

  return (
    <>
      <QueryClientProvider client={queryClient}>
        <ConfigProvider
          getTargetContainer={() => container || document.body}
          locale={antdLocale}
          direction={direction}
          // 对齐官方 ant-design-pro：antd 6 输入组件填充式变体
          variant="filled"
          // antd 6.7 起 Button 会通过 useVariant 继承全局 variant，
          // 官方使用的 antd 6.6.7 中 Button 不继承（默认 outlined），这里显式还原，
          // 避免重置等未指定 type 的默认按钮被 filled 化
          button={{ variant: 'outlined' }}
          theme={themeConfig}
        >
          <ProConfigProvider dark={isDark} hashed={true} intl={proIntl}>
            <RouterProvider
              router={router}
              context={{ queryClient, initialState, access }}
              defaultPreload={'intent'}
              defaultPendingComponent={Loading}
              defaultNotFoundComponent={NotFound404}
            />
          </ProConfigProvider>
        </ConfigProvider>
      </QueryClientProvider>
    </>
  )
}

export default TanStackApp;
