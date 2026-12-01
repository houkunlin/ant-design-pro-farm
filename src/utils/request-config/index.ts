import { AxiosError } from "axios";

export async function getData(error: any) {
  if (error instanceof AxiosError) {
    return error.response?.data ?? { code: 'T-LOCAL-0001', message: '未知错误，请联系系统管理员', traceId: '00000000' };
  } else if (error instanceof Error) {
    // @ts-ignore
    return error.data ?? { code: 'T-LOCAL-0002', message: '未知错误，请联系系统管理员', traceId: '00000000' };
  } else if (error instanceof Blob) {
    if (error.type.startsWith('application/json')) {
      return JSON.parse(await error.text());
    } else {
      return { code: 'T-LOCAL-0003', message: '未知错误，请联系系统管理员', traceId: '00000000' };
    }
  } else {
    return error;
  }
}
// 错误处理方案： 错误类型
export enum ErrorShowType {
  NONE = 0, // 无处理建议
  TIPS_ERROR = 10, // 错误消息
  TIPS_WARN = 11, // 警告消息
  TIPS_INFO = 12, // 信息消息
  TIPS_SUCCESS = 13, // 成功消息
  NOTIFICATION_ERROR = 20, // 错误通知
  NOTIFICATION_WARN = 21, // 警告通知
  NOTIFICATION_INFO = 22, // 信息通知
  NOTIFICATION_SUCCESS = 23, // 成功通知
  DIALOG_ERROR = 30, // 错误弹窗
  DIALOG_WARN = 31, // 警告弹窗
  DIALOG_INFO = 32, // 信息弹窗
  DIALOG_SUCCESS = 33, // 成功弹窗
}

// 与后端约定的响应数据格式
export interface ResponseStructure {
  success: boolean;
  code?: number;
  message?: string;
  data: any;
  showType?: ErrorShowType;
}
