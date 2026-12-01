import { QuestionOutlined } from '@ant-design/icons';
import type { ActionType, IntlType } from '@ant-design/pro-components';
import { message, Modal, Space, Typography } from 'antd';
import { type Key, type MutableRefObject, type ReactNode, useCallback } from 'react';

export type ProTableAlertProps<T> = {
  intl: IntlType;
  selectedRowKeys: (number | string | Key)[];
  selectedRows: T[];
  onCleanSelected: () => void;
}

/**
 * 表格顶部提示栏渲染，左侧内容
 * @param props 参数
 */
export function tableAlertRender<T>(props: ProTableAlertProps<T>) {
  const { selectedRowKeys, onCleanSelected } = props;
  return (
    <>
      <Space>
        已选择
        {selectedRowKeys.length}
        项
      </Space>
      <Typography.Link disabled={selectedRowKeys.length === 0} onClick={onCleanSelected} style={{ marginLeft: 15 }}>
        取消选择
      </Typography.Link>
    </>
  );
}

export type TableAlertOptionRenderOptions<T> = {
  /**
   * ProTable 的 actionRef 对象
   */
  actionRef?: MutableRefObject<ActionType | undefined>;
  /**
   * 直接接管删除按钮的点击事件
   * @param props
   */
  onDelete?: (props: ProTableAlertProps<T>) => void;
  /**
   * 删除成功时事件
   */
  onDeleteSuccess?: () => void;
  /**
   * 取消删除时的事件
   */
  onDeleteCancel?: () => void;
  /**
   * 删除数据的网络请求方法
   * @param ids
   * @param options
   */
  deleteDataRequest?: (ids: any[] | string[] | number[], options?: Record<string, any>) => Promise<any>;
  /**
   * 删除提示内容渲染
   * @param defaultDom 默认内容
   * @param props 参数
   */
  deleteAlertRender?: (defaultDom: ReactNode, props: ProTableAlertProps<T>) => ReactNode;
  /**
   * 按钮内容渲染
   * @param defaultDom 默认内容
   * @param handlerRemove 调用删除弹窗确认
   * @param props 参数
   */
  render?: (defaultDom: ReactNode, handlerRemove: () => void, props: ProTableAlertProps<T>) => ReactNode;
};

/**
 * 表格顶部提示栏渲染：右侧操作内容
 * @param options 参数
 */
export function tableAlertOptionRender<T>(options?: TableAlertOptionRenderOptions<T>) {
  const onDeleteSuccess = options?.onDeleteSuccess ? options?.onDeleteSuccess : () => {
    if (options?.actionRef?.current) {
      options.actionRef.current?.clearSelected?.();
      options.actionRef.current?.reload?.();
    }
  };

  return function(props: ProTableAlertProps<T>) {
    const { selectedRowKeys } = props;

    const handlerRemove = useCallback(() => {
      if (options?.onDelete) {
        return options?.onDelete?.(props);
      }
      const content = (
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
      Modal.confirm({
        title: '确认删除？',
        content: options?.deleteAlertRender ? options?.deleteAlertRender?.(content, props) : content,
        icon: <QuestionOutlined />,
        centered: true,
        maskClosable: true,
        okText: '确 定 删 除',
        async onOk() {
          if (options?.deleteDataRequest) {
            const hide = message.loading('正在删除数据，请稍候');
            await options?.deleteDataRequest?.(selectedRowKeys)?.finally(() => {
              hide();
            });
          }
          onDeleteSuccess();
        },
        onCancel: options?.onDeleteCancel,
      });

    }, [options, props, selectedRowKeys]);

    const deleteBtn = (<Typography.Link
      disabled={selectedRowKeys?.length === 0}
      onClick={handlerRemove}
    >
      批量删除
    </Typography.Link>);

    if (options?.render) {
      return options.render(deleteBtn, handlerRemove, props);
    }

    return (
      <Space size={16}>
        {deleteBtn}
      </Space>
    );
  };
}
