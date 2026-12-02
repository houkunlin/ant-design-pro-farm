import { Link } from "@tanstack/react-router";
import { Button, Card, Result } from "antd";
import React from "react";
import { useTranslation } from "react-i18next";

const Exception404: React.FC = () => {
  const { t } = useTranslation();
  return (
    <Card variant="borderless">
      <Result
        status="404"
        title="404"
        subTitle={t('pages.404.subTitle')}
        extra={
          <Link to="/">
            <Button type="primary">{t('pages.404.buttonText')}</Button>
          </Link>
        }
      />
    </Card>
  );
};

export default Exception404;
