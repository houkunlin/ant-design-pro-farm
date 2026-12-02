import { PageContainer } from '@ant-design/pro-components';
import { Outlet, useLocation, useNavigate } from '@tanstack/react-router';
import { Input } from 'antd';
import type { FC, ReactNode } from 'react';

type SearchProps = {
  children?: ReactNode;
};

const tabList = [
  {
    key: 'articles',
    tab: '文章',
  },
  {
    key: 'projects',
    tab: '项目',
  },
  {
    key: 'applications',
    tab: '应用',
  },
];

const Search: FC<SearchProps> = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const handleTabChange = (key: string) => {
    const pathname = location.pathname;
    const url =
      pathname === '/'
        ? ''
        : pathname.substring(0, pathname.lastIndexOf('/'));
    navigate({ to: `${url}/${key}` });
  };

  const getTabKey = () => {
    const tabKey = location.pathname.substring(
      location.pathname.lastIndexOf('/') + 1,
    );
    if (tabKey && tabKey !== '/') {
      return tabKey;
    }
    return 'articles';
  };

  return (
    <PageContainer
      content={
        <div style={{ textAlign: 'center' }}>
          <Input.Search
            placeholder="请输入"
            enterButton="搜索"
            size="large"
            style={{ maxWidth: 522, width: '100%' }}
          />
        </div>
      }
      tabList={tabList}
      tabActiveKey={getTabKey()}
      onTabChange={handleTabChange}
    >
      <Outlet />
    </PageContainer>
  );
};

export default Search;
