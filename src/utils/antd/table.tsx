import { PlusOutlined, QuestionOutlined } from '@ant-design/icons';
import type { ActionType, IntlType, ProTableProps } from '@ant-design/pro-components';
import { useMemoizedFn } from 'ahooks';
import { Button, message, Modal, Space } from 'antd';
import React, { type ComponentClass, type FunctionComponent, type Key, type MutableRefObject, useCallback } from 'react';
import isNil from "@/utils/lodash/isNil";

export function removeConfirmModal<T = any>(
  selectedRowKeys: API.IdType[],
  selectedRows?: T[],
  deleteFun?: (ids: API.IdType[], options?: Record<string, any>) => Promise<any>,
  ok?: () => void,
  renderDelete?: (
    dom: React.ReactNode,
    selectedRowKeys: API.IdType[],
    selectedRows?: T[],
  ) => React.ReactNode,
): Promise<any> {
  const deleteTipDom = (
    <>
      <p>
        确定要删除选中的 <strong>{selectedRowKeys?.length || 0}</strong> 项数据吗？
      </p>
      <p>
        您正在进行危险操作，删除数据是永久性、不可逆的操作，一旦删除，数据将无法找回，请谨慎选择。
      </p>
      <p>
        在进行删除操作之前，请务必仔细核对您的选择，并确保您已备份相关数据。如果您对数据的价值或必要性有所疑虑，请慎重考虑是否进行此操作。
      </p>
    </>
  );
  return new Promise((resolve, reject) => {
    Modal.confirm({
      title: '确认删除？',
      content: isNil(renderDelete)
        ? deleteTipDom
        : renderDelete?.(deleteTipDom, selectedRowKeys, selectedRows),
      icon: <QuestionOutlined />,
      centered: true,
      maskClosable: true,
      okText: '确 定 删 除',
      onOk() {
        const hide = message.loading('正在删除数据，请稍候');
        return deleteFun?.(selectedRowKeys)
          ?.then(resolve)
          ?.catch(reject)
          ?.finally(() => {
            ok?.();
            hide();
          });
      },
      onCancel() {
        reject('取消删除');
      },
    });
  });
}

export function removeConfirmProTable<T = any>(
  selectedRowKeys: API.IdType[],
  selectedRows?: T[],
  deleteFun?: (ids: API.IdType[], options?: Record<string, any>) => Promise<any>,
  actionRef?: MutableRefObject<ActionType | undefined>,
  renderDelete?: (
    dom: React.ReactNode,
    selectedRowKeys: API.IdType[],
    selectedRows?: T[],
  ) => React.ReactNode,
): Promise<any> {
  return removeConfirmModal<T>(
    selectedRowKeys,
    selectedRows,
    deleteFun,
    () => {
      actionRef?.current?.clearSelected?.();
      actionRef?.current?.reload();
    },
    renderDelete,
  );
}

export type UseTableProBasicType<T> = Pick<
  ProTableProps<any, any>,
  'toolBarRender' | 'tableAlertRender' | 'tableAlertOptionRender'
> & {
  removeConfirm: (selectedRowKeys: API.IdType[], selectedRows?: T[]) => Promise<any>;
};

/**
 * ProTable 组件的几个基本的参数配置
 * @param opts
 */
export function useAntdTableProBasicAction<T>(opts: {
  addPath?: string;
  deleteFun?: (ids: any[] | string[] | number[], options?: Record<string, any>) => Promise<any>;
  renderDelete?:
    | ((dom: React.ReactNode, selectedRowKeys: API.IdType[], selectedRows?: T[]) => React.ReactNode)
    | React.ReactNode;
  actionRef?: MutableRefObject<ActionType | undefined>;
  linkComponent?: FunctionComponent<{}> | ComponentClass<{}, any>,
}): UseTableProBasicType<T> {
  const actionReload = useCallback(() => {
    opts.actionRef?.current?.clearSelected?.();
    opts.actionRef?.current?.reload();
  }, [opts.actionRef]);

  const renderDelete = useMemoizedFn(
    (dom: React.ReactNode, selectedRowKeys: API.IdType[], selectedRows?: T[]) => {
      console.log('typeof opts.renderDelete', typeof opts.renderDelete);
      if (typeof opts.renderDelete === 'function') {
        return opts.renderDelete(dom, selectedRowKeys, selectedRows);
      }
      return (
        <>
          {dom}
          {opts.renderDelete}
        </>
      );
    },
  );

  const handlerRemove = useMemoizedFn((selectedRowKeys: API.IdType[], selectedRows?: T[]) => {
    return removeConfirmModal<T>(
      selectedRowKeys,
      selectedRows,
      opts.deleteFun,
      actionReload,
      renderDelete,
    );
  });

  return {
    removeConfirm: handlerRemove,
    toolBarRender: (
      // @ts-ignore
      action: ActionType | undefined,
      // @ts-ignore
      props: {
        selectedRowKeys?: (string | number)[];
        selectedRows?: T[];
      },
      children?: React.ReactNode[],
    ) => {
      const Link = opts.linkComponent;
      if (opts.addPath && Link) {
        return [
          React.createElement(Link, {
            key: 'jumpAddPath',
            // @ts-ignore
            to: opts.addPath,
            children: <Button type="primary">
              <PlusOutlined /> 新增
            </Button>,
          }),
          ...(children ?? []),
        ];
      }

      return [...(children ?? [])];
    },
    tableAlertRender: (props: {
      intl: IntlType;
      selectedRowKeys: (number | string | Key)[];
      selectedRows: T[];
      onCleanSelected: () => void;
      children?: React.ReactNode;
    }) => {
      const { selectedRowKeys, onCleanSelected, children } = props;
      return (
        <Space size={24}>
          <span>
            已选 {selectedRowKeys.length} 项
            <Button type="link" disabled={selectedRowKeys.length === 0} onClick={onCleanSelected}>
              取消选择
            </Button>
          </span>
          {children}
        </Space>
      );
    },
    tableAlertOptionRender: (props: {
      intl: IntlType;
      selectedRowKeys: (number | string | Key)[];
      selectedRows: T[];
      onCleanSelected: () => void;
      children?: React.ReactNode;
    }) => {
      const { selectedRowKeys, selectedRows, children } = props;
      return (
        <Space size={16}>
          <Button
            type="link"
            disabled={selectedRowKeys.length === 0}
            onClick={() => handlerRemove(selectedRowKeys, selectedRows)}
          >
            批量删除
          </Button>
          {children}
        </Space>
      );
    },
  };
}
