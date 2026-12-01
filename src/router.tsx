import NotFound404 from "@/404.tsx";
import PageLoadingWaiting from '@/components/PageLoadingWaiting';
import { genSearchConfig, queryClient } from '@/config';
import {
  getAntdLocale,
  getDayjsLocale,
  getDirection,
  normalizeLanguage,
} from '@/config/antd-locale';
import Loading from "@/loading.tsx";
import { type InitialStateType, type AccessType, useInitialState } from '@/models';
import { routeTree } from '@/routeTree.gen';
import { enUSIntl, intlMap, ProConfigProvider } from "@ant-design/pro-components";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createHashHistory, createRouter, RouterProvider, } from '@tanstack/react-router';
import { ConfigProvider, theme } from "antd";
import dayjs from 'dayjs';
// @ts-ignore
import JSONBigNumber from 'json-bignumber';
import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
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
  const antdLocale = getAntdLocale(language);
  const dayjsLocale = getDayjsLocale(language);
  const direction = getDirection(language);
  const proIntl = intlMap[language as keyof typeof intlMap] ?? enUSIntl;
  const colorWeak = !!initialState?.settings?.colorWeak;

  useEffect(() => {
    dayjs.locale(dayjsLocale);
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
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
      <Helmet>
        <title>正在初始化 . . .</title>
      </Helmet>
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
        },
      }
      : {}),
  };

  return (
    <>
      <QueryClientProvider client={queryClient}>
        <ConfigProvider
          getTargetContainer={() => container || document.body}
          locale={antdLocale}
          direction={direction}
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
