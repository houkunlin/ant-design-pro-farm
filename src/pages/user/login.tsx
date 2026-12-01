import { Footer, SelectLang } from "@/components";
import { queryClient } from "@/config";
import { useInitialState } from "@/models";
import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { LoginForm, ProFormText } from "@ant-design/pro-components";
import { currentUserQueryOptions } from '@/services/ant-design-pro/queries';
import { useNavigate, useSearch } from "@tanstack/react-router";
import { Tabs } from "antd";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { useStyles } from "./styles.ts";

export default function Login() {
  const { t } = useTranslation();
  const { styles } = useStyles();
  const navigate = useNavigate();
  const search = useSearch({ from: '/user/login' });
  const { setInitialState } = useInitialState();
  return (
    <div className={styles.container}>
      <Helmet>
        <title>
          {t('menu.login')}
        </title>
      </Helmet>
      <div className={styles.lang}>
        <SelectLang />
      </div>
      <div
        style={{
          flex: '1',
          padding: '32px 0',
        }}
      >
        <LoginForm
          contentStyle={{
            minWidth: 280,
            maxWidth: '75vw',
          }}
          logo={<img alt="logo" src="./logo.svg" />}
          title="Ant Design"
          subTitle={<></>}
          initialValues={{
            autoLogin: true,
          }}
          onFinish={async () => {
            // 登录成功后拉取用户信息写入 initialState，再跳转到 redirect 指定页面或首页
            const currentUser = await queryClient.fetchQuery({
              ...currentUserQueryOptions,
              staleTime: 0,
            });
            setInitialState((s) => ({ ...s, currentUser }));
            return new Promise(resolve => {
              setTimeout(() => {
                navigate({ to: search.redirect ?? '/' });
                resolve();
              }, 2000);
            })
          }}
        >
          <Tabs
            centered
            items={[
              {
                key: 'login',
                label: t('pages.login.accountLogin.tab'),
              }
            ]}
          />
          <ProFormText
            name="username"
            fieldProps={{
              size: 'large',
              prefix: <UserOutlined />,
              autoComplete: 'username',
            }}
            placeholder={t('app.login.username.placeholder')}
            rules={[
              {
                required: true,
                message: t('pages.login.username.required'),
              },
            ]}
          />
          <ProFormText.Password
            name="password"
            fieldProps={{
              size: 'large',
              prefix: <LockOutlined />,
              allowClear: true,
              autoComplete: 'password',
            }}
            placeholder={t('app.login.password.placeholder')}
            rules={[
              {
                required: true,
                message: t('pages.login.password.required'),
              },
            ]}
          />
        </LoginForm>
      </div>
      <Footer />
    </div>
  );
}
