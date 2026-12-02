import type {
  ActionType,
  ProColumns,
  ProDescriptionsItemProps,
} from '@ant-design/pro-components';
import {
  FooterToolbar,
  PageContainer,
  ProDescriptions,
  ProTable,
} from '@ant-design/pro-components';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Button, Drawer, type FormInstance, Input } from 'antd';
import React, { useCallback, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { removeRule, rule } from '@/services/table-list/api';
import CreateForm from './components/CreateForm';
import UpdateForm from './components/UpdateForm';

const TableList: React.FC = () => {
  const actionRef = useRef<ActionType | null>(null);
  const queryClient = useQueryClient();

  const [showDetail, setShowDetail] = useState<boolean>(false);
  const [currentRow, setCurrentRow] = useState<API.RuleListItem>();
  const [selectedRowsState, setSelectedRows] = useState<API.RuleListItem[]>([]);

  /**
   * @en-US International configuration
   * @zh-CN 国际化配置
   * */
  const { t } = useTranslation();

  const { message } = App.useApp();

  const { mutate: delRun, isPending: loading } = useMutation({
    mutationFn: removeRule,
    onSuccess: () => {
      setSelectedRows([]);
      actionRef.current?.reloadAndRest?.();
      queryClient.invalidateQueries({ queryKey: ['rule'] });

      message.success('Deleted successfully and will refresh soon');
    },
    onError: () => {
      message.error('Delete failed, please try again');
    },
  });

  const columns: ProColumns<API.RuleListItem>[] = [
    {
      title: t('pages.searchTable.updateForm.ruleName.nameLabel', {
        defaultValue: 'Rule name',
      }),
      dataIndex: 'name',
      render: (dom, entity) => {
        return (
          <Button
            type="link"
            onClick={() => {
              setCurrentRow(entity);
              setShowDetail(true);
            }}
          >
            {dom}
          </Button>
        );
      },
    },
    {
      title: t('pages.searchTable.titleDesc', {
        defaultValue: 'Description',
      }),
      dataIndex: 'desc',
      valueType: 'textarea',
    },
    {
      title: t('pages.searchTable.titleCallNo', {
        defaultValue: 'Number of service calls',
      }),
      dataIndex: 'callNo',
      sorter: true,
      hideInForm: true,
      renderText: (val: string) =>
        `${val}${t('pages.searchTable.tenThousand', {
          defaultValue: ' 万 ',
        })}`,
    },
    {
      title: t('pages.searchTable.titleStatus', {
        defaultValue: 'Status',
      }),
      dataIndex: 'status',
      hideInForm: true,
      valueEnum: {
        0: {
          text: t('pages.searchTable.nameStatus.default', {
            defaultValue: 'Shut down',
          }),
          status: 'Default',
        },
        1: {
          text: t('pages.searchTable.nameStatus.running', {
            defaultValue: 'Running',
          }),
          status: 'Processing',
        },
        2: {
          text: t('pages.searchTable.nameStatus.online', {
            defaultValue: 'Online',
          }),
          status: 'Success',
        },
        3: {
          text: t('pages.searchTable.nameStatus.abnormal', {
            defaultValue: 'Abnormal',
          }),
          status: 'Error',
        },
      },
    },
    {
      title: t('pages.searchTable.titleUpdatedAt', {
        defaultValue: 'Last scheduled time',
      }),
      sorter: true,
      dataIndex: 'updatedAt',
      valueType: 'dateTime',
      formItemRender: (
        item: ProColumns<API.RuleListItem>,
        {
          defaultRender,
          ...rest
        }: {
          defaultRender: (
            item: ProColumns<API.RuleListItem>,
          ) => React.ReactNode;
        },
        form: FormInstance,
      ) => {
        const status = form.getFieldValue('status');
        if (`${status}` === '0') {
          return false;
        }
        if (`${status}` === '3') {
          return (
            <Input
              {...rest}
              placeholder={t('pages.searchTable.exception', {
                defaultValue: 'Please enter the reason for the exception!',
              })}
            />
          );
        }
        return defaultRender(item);
      },
    },
    {
      title: t('pages.searchTable.titleOption', {
        defaultValue: 'Operating',
      }),
      dataIndex: 'option',
      valueType: 'option',
      render: (_, record) => [
        <UpdateForm
          trigger={
            <Button type="link">
              {t('pages.searchTable.config', {
                defaultValue: 'Configuration',
              })}
            </Button>
          }
          key="config"
          onOk={actionRef.current?.reload}
          values={record}
        />,
        <a key="subscribeAlert" href="https://procomponents.ant.design/">
          {t('pages.searchTable.subscribeAlert', {
            defaultValue: 'Subscribe to alerts',
          })}
        </a>,
      ],
    },
  ];

  /**
   *  Delete node
   * @zh-CN 删除节点
   *
   * @param selectedRows
   */
  const handleRemove = useCallback(
    async (selectedRows: API.RuleListItem[]) => {
      if (!selectedRows?.length) {
        message.warning('请选择删除项');

        return;
      }

      await delRun({
        data: {
          key: selectedRows.map((row) => row.key),
        },
      });
    },
    [delRun, message],
  );

  return (
    <PageContainer>
      <ProTable<API.RuleListItem, API.PageParams>
        headerTitle={t('pages.searchTable.title', {
          defaultValue: 'Enquiry form',
        })}
        actionRef={actionRef}
        rowKey="key"
        search={{
          labelWidth: 120,
        }}
        toolBarRender={() => [
          <CreateForm key="create" reload={actionRef.current?.reload} />,
        ]}
        request={rule}
        columns={columns}
        rowSelection={{
          onChange: (_, selectedRows) => {
            setSelectedRows(selectedRows);
          },
        }}
      />
      {selectedRowsState?.length > 0 && (
        <FooterToolbar
          extra={
            <div>
              {t('pages.searchTable.chosen', {
                defaultValue: 'Chosen',
              })}{' '}
              <span style={{ fontWeight: 600 }}>
                {selectedRowsState.length}
              </span>{' '}
              {t('pages.searchTable.item', { defaultValue: '项' })}
              &nbsp;&nbsp;
              <span>
                {t('pages.searchTable.totalServiceCalls', {
                  defaultValue: 'Total number of service calls',
                })}{' '}
                {selectedRowsState.reduce(
                  (pre, item) => pre + (item.callNo ?? 0),
                  0,
                )}{' '}
                {t('pages.searchTable.tenThousand', { defaultValue: '万' })}
              </span>
            </div>
          }
        >
          <Button
            loading={loading}
            onClick={() => {
              handleRemove(selectedRowsState);
            }}
          >
            {t('pages.searchTable.batchDeletion', {
              defaultValue: 'Batch deletion',
            })}
          </Button>
          <Button type="primary">
            {t('pages.searchTable.batchApproval', {
              defaultValue: 'Batch approval',
            })}
          </Button>
        </FooterToolbar>
      )}

      <Drawer
        size={600}
        open={showDetail}
        onClose={() => {
          setCurrentRow(undefined);
          setShowDetail(false);
        }}
        closable={false}
      >
        {currentRow?.name && (
          <ProDescriptions<API.RuleListItem>
            column={2}
            title={currentRow?.name}
            request={async () => ({
              data: currentRow || {},
            })}
            params={{
              id: currentRow?.name,
            }}
            columns={columns as ProDescriptionsItemProps<API.RuleListItem>[]}
          />
        )}
      </Drawer>
    </PageContainer>
  );
};

export default TableList;
