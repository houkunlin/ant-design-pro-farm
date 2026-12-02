import { waitTime } from '../mock';

/**
 * 基础表单提交（mock：直接返回成功）。
 */
export async function fakeSubmitBasicForm(_params: any) {
  await waitTime();
  return { data: { message: 'Ok' } };
}

/**
 * 高级表单提交（mock：直接返回成功）。
 */
export async function fakeSubmitAdvancedForm(_params: any) {
  await waitTime();
  return { data: { message: 'Ok' } };
}
