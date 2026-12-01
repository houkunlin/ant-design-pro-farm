import { useInitialState } from "@/models";
import { outLogin } from '@/services/ant-design-pro/api';
import { LogoutOutlined } from '@ant-design/icons';
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { Spin, type MenuProps } from 'antd';
import { createStyles } from 'antd-style';
import { isNil } from 'es-toolkit';
import React, { useCallback } from 'react';
import { flushSync } from 'react-dom';
import { useTranslation } from 'react-i18next';
import HeaderDropdown from '../HeaderDropdown';

export type GlobalHeaderRightProps = {
  menu?: boolean;
  children?: React.ReactNode;
};

type MenuInfo = Parameters<NonNullable<MenuProps['onClick']>>[0];

export const AvatarName = () => {
  const { initialState } = useInitialState();
  const { currentUser } = initialState ?? {};
  return <span className="anticon">{currentUser?.nickname}</span>;
};

const useStyles = createStyles(({ token }) => {
  return {
    action: {
      display: 'flex',
      height: '48px',
      marginLeft: 'auto',
      overflow: 'hidden',
      alignItems: 'center',
      padding: '0 8px',
      cursor: 'pointer',
      borderRadius: token.borderRadius,
      '&:hover': {
        backgroundColor: token.colorBgTextHover,
      },
    },
  };
});

export const AvatarDropdown: React.FC<GlobalHeaderRightProps> = ({ children }) => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  /**
   * 退出登录，并且将当前的 url 保存
   */
  const loginOut = useCallback(async () => {
    await outLogin();
    const { searchStr, pathname } = location;
    // hash 路由下 redirect 参数位于 location.search（已解析的 search 对象）中
    const redirect = (location.search as { redirect?: string }).redirect;
    if (pathname !== '/user/login' && !redirect) {
      if (pathname === '/') {
        // 经过测试，退出登录后，框架能够正常移除需要登录的菜单
        return;
      }
      navigate({
        to: '/user/login',
        replace: true,
        search: { redirect: pathname + searchStr },
      });
    }
  }, [location, navigate]);
  const { styles } = useStyles();

  const { initialState, setInitialState } = useInitialState();

  const onMenuClick = useCallback(
    (event: MenuInfo) => {
      const { key } = event;
      if (key === 'logout') {
        flushSync(() => {
          setInitialState((s) => ({ ...s, currentUser: undefined }));
        });
        loginOut();
      }
    },
    [setInitialState, loginOut],
  );

  const loading = (
    <span className={styles.action}>
      <Spin
        size="small"
        style={{
          marginLeft: 8,
          marginRight: 8,
        }}
      />
    </span>
  );

  if (!initialState) {
    return loading;
  }

  const { currentUser } = initialState;

  if (isNil(currentUser) || isNil(currentUser?.id) || isNil(currentUser?.nickname)) {
    return (
      <>
        <div style={{ display: 'flex', height: 26 }}>
          <Link to={'/user/login'} search={{ redirect: location.pathname + location.searchStr }}>
            {t('menu.login')}
          </Link>
        </div>
      </>
    );
  }

  const menuItems = [
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: t('menu.account.logout'),
    },
  ];

  return (
    <HeaderDropdown
      menu={{
        selectedKeys: [],
        onClick: onMenuClick,
        items: menuItems,
      }}
    >
      {children}
    </HeaderDropdown>
  );
};
