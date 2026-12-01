import { GithubOutlined } from '@ant-design/icons';
import { DefaultFooter } from '@ant-design/pro-components';
import React from 'react';
import { useTranslation } from 'react-i18next';

// 年份在模块加载时计算一次，避免渲染期调用不纯函数（react/purity）
const currentYear = new Date().getFullYear();

const Footer: React.FC = () => {
  const { t } = useTranslation();

  return (
    <DefaultFooter
      style={{
        background: 'none',
      }}
      copyright={t('app.footer.copyright', { year: currentYear })}
      links={[
        {
          key: 'Ant Design Pro',
          title: 'Ant Design Pro',
          href: 'https://pro.ant.design',
          blankTarget: true,
        },
        {
          key: 'github',
          title: <GithubOutlined />,
          href: 'https://github.com/ant-design/ant-design-pro',
          blankTarget: true,
        },
        {
          key: 'Ant Design',
          title: 'Ant Design',
          href: 'https://ant.design',
          blankTarget: true,
        },
      ]}
    />
  );
};

export default Footer;
