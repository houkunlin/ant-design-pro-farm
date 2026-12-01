import { PageContainer } from "@ant-design/pro-components";
import { Link, useCanGoBack } from "@tanstack/react-router";
import type { NotFoundRouteProps } from "@tanstack/react-router";
import { Button, Result, Space } from "antd";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";

export default function NotFound404(props: NotFoundRouteProps) {
  const { t } = useTranslation();
  const canGoBack = useCanGoBack();
  return (
    <PageContainer pageHeaderRender={false} style={{ background: 'white' }}>
      {
        !props.data && (
          <Helmet>
            <title>{t('pages.404.subTitle')}</title>
          </Helmet>
        )
      }
      <Result
        status={'404'}
        title={'404'}
        subTitle={t('pages.404.subTitle')}
        extra={<Space>
          <Link to={'/'}><Button type={'primary'}>{t('pages.404.buttonText')}</Button></Link>
          {
            canGoBack && <Button onClick={window.history.back}>{t('app.404.back')}</Button>
          }
        </Space>}
      />
    </PageContainer>
  )
}
