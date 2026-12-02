import { PlusOutlined } from '@ant-design/icons';
import {
  type ActionType,
  ModalForm,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Button } from 'antd';
import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { addRule } from '@/services/table-list/api';

interface CreateFormProps {
  reload?: ActionType['reload'];
}

const CreateForm: FC<CreateFormProps> = (props) => {
  const { reload } = props;

  const { message } = App.useApp();
  const queryClient = useQueryClient();
  /**
   * @en-US International configuration
   * @zh-CN 国际化配置
   * */
  const { t } = useTranslation();

  const { mutateAsync: run, isPending: loading } = useMutation({
    mutationFn: addRule,
    onSuccess: () => {
      message.success('Added successfully');
      queryClient.invalidateQueries({ queryKey: ['rule'] });
      reload?.();
    },
    onError: () => {
      message.error('Adding failed, please try again!');
    },
  });

  return (
    <ModalForm
      title={t('pages.searchTable.createForm.newRule', {
        defaultValue: 'New rule',
      })}
      trigger={
        <Button type="primary" icon={<PlusOutlined />}>
          {t('pages.searchTable.new', { defaultValue: 'New' })}
        </Button>
      }
      width="400px"
      modalProps={{ okButtonProps: { loading } }}
      onFinish={async (value) => {
        try {
          await run({ name: value.name, desc: value.desc });
          return true;
        } catch {
          return false;
        }
      }}
    >
      <ProFormText
        rules={[
          {
            required: true,
            message: t('pages.searchTable.ruleName', {
              defaultValue: 'Rule name is required',
            }),
          },
        ]}
        width="md"
        name="name"
      />
      <ProFormTextArea width="md" name="desc" />
    </ModalForm>
  );
};

export default CreateForm;
