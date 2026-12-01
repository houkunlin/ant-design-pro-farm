import bg1 from '@/assets/images/C2TWRpJpiC0AAAAAAAAAAAAAFl94AQBr.webp';
import bg2 from '@/assets/images/F6vSTbj8KpYAAAAAAAAAAAAAFl94AQBr.webp';
import { AvatarDropdown, AvatarName, Footer, Question, SelectLang } from "@/components";
import i18n from '@/config/i18n';
import { queryClient } from '@/config/react-query';
import type { InitialStateType, UseInitialStateType } from "@/models";
import { currentUserQueryOptions } from '@/services/ant-design-pro/queries';
import type { RequestConfig } from "@/utils";
import { type ProLayoutProps, type Settings as LayoutSettings } from '@ant-design/pro-components';
import { Link } from "@tanstack/react-router";
import defaultSettings from '../config/defaultSettings';

const loginPath = '/user/login';

/**
 * 获取当前路由 pathname。
 *
 * 项目使用 createHashHistory，地址栏形如 `/#/user/login`，
 * 此时 window.location.pathname 始终是 `/`，需要从 hash 中取真实路径。
 */
function getCurrentPathname() {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash) {
    return window.location.pathname;
  }
  return hash.split('?')[0] || '/';
}

/**
 * @see  https://umijs.org/zh-CN/plugins/plugin-initial-state
 * */
export async function getInitialState(): Promise<InitialStateType> {
  const fetchUserInfo = async () => {
    try {
      return await queryClient.fetchQuery({
        ...currentUserQueryOptions,
        staleTime: 0,
      });
    } catch (error) {
      console.log('fetchUserInfo', error);
      // history.push(loginPath);
    }
    return undefined;
  };

  const settings = { ...defaultSettings } as Partial<LayoutSettings>;

  // 如果不是登录页面，执行
  if (getCurrentPathname() !== loginPath) {
    const currentUser = await fetchUserInfo();
    return {
      fetchUserInfo,
      currentUser,
      settings: settings,
    };
  }
  return {
    fetchUserInfo,
    settings: settings,
  };
}

type LayoutParams = Pick<UseInitialStateType, 'initialState' | 'setInitialState'>;

// ProLayout 支持的api https://procomponents.ant.design/components/layout
export const layout = ({ initialState }: LayoutParams) => {
  const settings = { ...defaultSettings, ...(initialState?.settings ?? {}) };
  return {
    actionsRender: (props) => {
      // console.log('actionsRender', props);
      if (props.isMobile) return [];
      if (typeof window === 'undefined') return [];
      return [
        // props.layout !== 'side' && document.body.clientWidth > 1400 ? (
        //   <SearchInput />
        // ) : undefined,
        <SelectLang key="lang" />,
        <Question key="doc" />,
      ];
    },
    avatarProps: {
      src: initialState?.currentUser?.avatar,
      title: <AvatarName />,
      render: (_props, defaultDom) => {
        return <AvatarDropdown menu>{defaultDom}</AvatarDropdown>;
      },
    },
    disableMobile: false,
    disableContentMargin: false,
    breadcrumbRender: false,
    waterMarkProps: {
      content: initialState?.currentUser?.nickname,
    },
    contentStyle: { padding: 0 },
    footerRender: (props) => {
      // @ts-ignore
      const breadcrumb = props.breadcrumb as Record<any, any>;
      const route = props.location?.pathname ? breadcrumb[props.location?.pathname] : undefined;
      if (route && route.footerRender === false) {
        // 做一些兼容，因为某些原因，如果不这样处理的话，页脚会出现闪烁（先显示，再隐藏）
        return undefined;
      }
      return (<Footer />);
    },
    onPageChange: (location) => {
      // 如果没有登录，重定向到 login
      if (!initialState?.currentUser && location?.pathname !== loginPath) {
        // history.push(loginPath);
      }
    },
    bgLayoutImgList: [
      {
        src: bg1,
        left: 85,
        bottom: 100,
        height: '303px',
      },
      {
        src: bg1,
        bottom: -68,
        right: -45,
        height: '303px',
      },
      {
        src: bg2,
        bottom: 0,
        left: 0,
        width: '331px',
      },
    ],
    headerTitleRender: (logo, title, _) => {
      // console.log('headerTitleRender', logo, title, _);
      const defaultDom = (
        <Link
          to={'/'}
          draggable={false}
          onDragStart={(e) => {
            e.preventDefault();
          }}
        >
          {logo}
          {title}
        </Link>
      );
      if (typeof window === 'undefined') return defaultDom;
      if (document.body.clientWidth < 1400) {
        return defaultDom;
      }
      if (_.isMobile) return defaultDom;
      return (
        <>
          {defaultDom}
        </>
      );
    },
    menuFooterRender: (props) => {
      if (props?.collapsed) return undefined;
      return (
        <div
          style={{
            textAlign: 'center',
            paddingBlockStart: 12,
          }}
        >
          <div>{i18n.t('app.footer.company', { year: new Date().getFullYear() })}</div>
          <div>{i18n.t('app.footer.by')}</div>
        </div>
      );
    },
    // links: isDev
    //   ? [
    //     <Link key="openapi" to="/umi/plugin/openapi" target="_blank">
    //       <LinkOutlined />
    //       <span>OpenAPI 文档</span>
    //     </Link>,
    //   ]
    //   : [],
    // 自定义 403 页面
    // unAccessible: <div>unAccessible</div>,
    ...settings,
  } as ProLayoutProps;
};

/**
 * @name request 配置，可以配置错误处理
 * 它基于 axios 和 ahooks 的 useRequest 提供了一套统一的网络请求和错误处理方案。
 * @doc https://umijs.org/docs/max/request#配置
 */
export const request: RequestConfig = {};
