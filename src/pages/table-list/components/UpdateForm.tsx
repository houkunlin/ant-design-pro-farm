import {
  ProFormDateTimePicker,
  ProFormRadio,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
  StepsForm,
} from '@ant-design/pro-components';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Modal } from 'antd';
import React, { cloneElement, useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { updateRule } from '@/services/table-list/api';

type UpdateFormProps = {
  trigger?: React.ReactElement<any>;
  onOk?: () => void;
  values: Partial<API.RuleListItem>;
};

const UpdateForm: React.FC<UpdateFormProps> = (props) => {
  const { onOk, values, trigger } = props;

  const { t } = useTranslation();
  const queryClient = useQueryClient();

  const [open, setOpen] = useState(false);

  const { message } = App.useApp();

  const { mutateAsync: run } = useMutation({
    mutationFn: updateRule,
    onSuccess: () => {
      message.success('Configuration is successful');
      queryClient.invalidateQueries({ queryKey: ['rule'] });
      onOk?.();
    },
    onError: () => {
      message.error('Configuration failed, please try again!');
    },
  });

  const onCancel = useCallback(() => {
    setOpen(false);
  }, []);

  const onOpen = useCallback(() => {
    setOpen(true);
  }, []);

  const onFinish = useCallback(
    async (values?: any) => {
      await run({ key: values?.key, name: values?.name, desc: values?.desc });
      onCancel();
    },
    [onCancel, run],
  );

  return (
    <>
      {trigger
        ? cloneElement(trigger, {
            onClick: onOpen,
          })
        : null}
      <StepsForm
        stepsProps={{
          size: 'small',
        }}
        stepsFormRender={(dom, submitter) => {
          return (
            <Modal
              width={640}
              styles={{
                body: {
                  padding: '32px 40px 48px',
                },
              }}
              destroyOnHidden
              title={t('pages.searchTable.updateForm.ruleConfig', {
                defaultValue: '规则配置',
              })}
              open={open}
              footer={submitter}
              onCancel={onCancel}
            >
              {dom}
            </Modal>
          );
        }}
        onFinish={onFinish}
      >
        <StepsForm.StepForm
          initialValues={values}
          title={t('pages.searchTable.updateForm.basicConfig', {
            defaultValue: '基本信息',
          })}
        >
          <ProFormText
            name="name"
            label={t('pages.searchTable.updateForm.ruleName.nameLabel', {
              defaultValue: '规则名称',
            })}
            width="md"
            rules={[
              {
                required: true,
                message: t(
                  'pages.searchTable.updateForm.ruleName.nameRules',
                  { defaultValue: '请输入规则名称！' },
                ),
              },
            ]}
          />
          <ProFormTextArea
            name="desc"
            width="md"
            label={t('pages.searchTable.updateForm.ruleDesc.descLabel', {
              defaultValue: '规则描述',
            })}
            placeholder={t(
              'pages.searchTable.updateForm.ruleDesc.descPlaceholder',
              { defaultValue: '请输入至少五个字符' },
            )}
            rules={[
              {
                required: true,
                message: t(
                  'pages.searchTable.updateForm.ruleDesc.descRules',
                  { defaultValue: '请输入至少五个字符的规则描述！' },
                ),
                min: 5,
              },
            ]}
          />
        </StepsForm.StepForm>
        <StepsForm.StepForm
          initialValues={{
            target: '0',
            template: '0',
          }}
          title={t('pages.searchTable.updateForm.ruleProps.title', {
            defaultValue: '配置规则属性',
          })}
        >
          <ProFormSelect
            name="target"
            width="md"
            label={t('pages.searchTable.updateForm.object', {
              defaultValue: '监控对象',
            })}
            valueEnum={{
              0: '表一',
              1: '表二',
            }}
          />
          <ProFormSelect
            name="template"
            width="md"
            label={t(
              'pages.searchTable.updateForm.ruleProps.templateLabel',
              { defaultValue: '规则模板' },
            )}
            valueEnum={{
              0: '规则模板一',
              1: '规则模板二',
            }}
          />
          <ProFormRadio.Group
            name="type"
            label={t('pages.searchTable.updateForm.ruleProps.typeLabel', {
              defaultValue: '规则类型',
            })}
            options={[
              {
                value: '0',
                label: '强',
              },
              {
                value: '1',
                label: '弱',
              },
            ]}
          />
        </StepsForm.StepForm>
        <StepsForm.StepForm
          initialValues={{
            type: '1',
            frequency: 'month',
          }}
          title={t('pages.searchTable.updateForm.schedulingPeriod.title', {
            defaultValue: '设定调度周期',
          })}
        >
          <ProFormDateTimePicker
            name="time"
            width="md"
            label={t(
              'pages.searchTable.updateForm.schedulingPeriod.timeLabel',
              { defaultValue: '开始时间' },
            )}
            rules={[
              {
                required: true,
                message: t(
                  'pages.searchTable.updateForm.schedulingPeriod.timeRules',
                  { defaultValue: '请选择开始时间！' },
                ),
              },
            ]}
          />
          <ProFormSelect
            name="frequency"
            label={t('pages.searchTable.updateForm.object', {
              defaultValue: '监控对象',
            })}
            width="md"
            valueEnum={{
              month: '月',
              week: '周',
            }}
          />
        </StepsForm.StepForm>
      </StepsForm>
    </>
  );
};

export default UpdateForm;
