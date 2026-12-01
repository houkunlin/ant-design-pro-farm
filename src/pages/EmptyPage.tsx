import { PageContainer } from "@ant-design/pro-components";
import { Card, Result } from "antd";
import { useTranslation } from "react-i18next";

export default function EmptyPage() {
  const { t } = useTranslation();
  return (
    <PageContainer pageHeaderRender={false}>
      <Card>
        <Result
          status={"404"}
          title={t('app.empty.title')}
          subTitle={t('app.empty.subTitle')}
        />
      </Card>
    </PageContainer>
  );
}
