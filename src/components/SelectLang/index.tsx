import { GlobalOutlined } from '@ant-design/icons';
import { LANGUAGE_OPTIONS, normalizeLanguage } from '@/config/antd-locale';
import { Button, Dropdown } from 'antd';
import type { MenuProps } from 'antd';
import { useTranslation } from 'react-i18next';

export type SelectLangProps = {
  className?: string;
};

const menuItems: MenuProps['items'] = LANGUAGE_OPTIONS.map((item) => ({
  key: item.key,
  label: item.label,
}));

export default function SelectLang({ className }: SelectLangProps) {
  const { t, i18n } = useTranslation();
  const currentLanguage = normalizeLanguage(i18n.language);

  const onMenuClick: MenuProps['onClick'] = ({ key }) => {
    void i18n.changeLanguage(key);
  };

  return (
    <Dropdown
      placement="bottomRight"
      trigger={['click']}
      menu={{
        items: menuItems,
        selectable: true,
        selectedKeys: [currentLanguage],
        onClick: onMenuClick,
      }}
    >
      <Button
        type="text"
        icon={<GlobalOutlined />}
        className={className}
        aria-label={t('navBar.lang')}
        title={t('navBar.lang')}
      />
    </Dropdown>
  );
}
