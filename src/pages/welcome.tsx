import { PageContainer } from '@ant-design/pro-components';
import { useInitialState } from '@/models';
import { Card } from 'antd';
import React from 'react';
import { useTranslation } from 'react-i18next';

interface InfoCardProps {
  title: string;
  index: number;
  desc: string;
  href: string;
}

const InfoCard: React.FC<InfoCardProps> = ({ title, index, desc, href }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={title}>
    <Card hoverable size="small">
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <div
          style={{
            flex: '0 0 40px',
            width: 40,
            height: 40,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 8,
            background: '#1677ff',
            color: '#fff',
            fontWeight: 700,
            fontSize: 16,
          }}
        >
          {index}
        </div>
        <div style={{ minWidth: 0, flex: 1 }}>
          <h4 style={{ margin: '0 0 4px', fontSize: 14, fontWeight: 600 }}>
            {title}
          </h4>
          <p
            style={{
              margin: 0,
              fontSize: 12,
              color: '#71717a',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {desc}
          </p>
        </div>
      </div>
    </Card>
  </a>
);

const infoCards = [
  {
    index: 1,
    href: 'https://umijs.org/docs/introduce/introduce',
    titleId: 'pages.welcome.infoCard.umi.title',
    titleDefault: 'Learn umi',
    descId: 'pages.welcome.infoCard.umi.desc',
    descDefault:
      'umi is an extensible enterprise-level frontend framework based on routing, supporting both config-based and convention-based routes.',
  },
  {
    index: 2,
    href: 'https://ant.design',
    titleId: 'pages.welcome.infoCard.antd.title',
    titleDefault: 'Learn Ant Design',
    descId: 'pages.welcome.infoCard.antd.desc',
    descDefault:
      'antd is a React UI component library based on the Ant Design system, mainly for enterprise-level mid-end products.',
  },
  {
    index: 3,
    href: 'https://procomponents.ant.design',
    titleId: 'pages.welcome.infoCard.procomponents.title',
    titleDefault: 'Learn Pro Components',
    descId: 'pages.welcome.infoCard.procomponents.desc',
    descDefault:
      'ProComponents provides higher-abstraction template components on top of Ant Design, with one-component-one-page philosophy.',
  },
] as const;

const Welcome: React.FC = () => {
  const { t } = useTranslation();
  const { initialState } = useInitialState();
  const isDark = initialState?.settings?.navTheme === 'realDark';

  return (
    <PageContainer
      title={
        <>
          {t('pages.welcome.celebrationTitle', { v6: 'V6' })} 🎉
        </>
      }
    >
      <div
        data-theme={isDark ? 'dark' : 'light'}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        <Card>
          <div style={{ padding: '8px 0' }}>
            本项目基于 Farm + TanStack Router + TanStack Query + Ant Design +
            Ant Design Pro Components 构建，保持了官方 Ant Design Pro 的布局与约定式写法。
          </div>
        </Card>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          {infoCards.map((card) => (
            <InfoCard
              key={card.href}
              index={card.index}
              href={card.href}
              title={t(card.titleId, { defaultValue: card.titleDefault })}
              desc={t(card.descId, { defaultValue: card.descDefault })}
            />
          ))}
        </div>
      </div>
    </PageContainer>
  );
};

export default Welcome;
