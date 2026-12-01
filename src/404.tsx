import { PageContainer } from "@ant-design/pro-components";
import { Link, useCanGoBack } from "@tanstack/react-router";
import { Button, Result, Space } from "antd";
import { useTranslation } from "react-i18next";

export default function NotFound404() {
  const { t } = useTranslation();
  const canGoBack = useCanGoBack();
  return (
    <PageContainer pageHeaderRender={false} style={{ background: 'white' }}>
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
