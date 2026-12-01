/**
 * 获取当前登录用户信息。
 *
 * 当前为 mock 实现；接入后端后改用 @/utils/request 请求真实接口。
 */
export async function currentUser(_options?: { [key: string]: any }): Promise<SERVER.CurrentUserVo> {
  return {
    id: '1',
    nickname: '管理员',
    avatar: '',
    authorities: ['admin'],
  };
}

/**
 * 退出登录。
 */
export async function outLogin(_options?: { [key: string]: any }) {
  return {};
}
