import isNil from "@/utils/lodash/isNil";

export type AccessObjectType = {
  check: (key: string) => boolean | undefined;
  access: Record<string | symbol, boolean | undefined>;
  __isLogin: boolean;
  __isAdmin: boolean;
  __isNotLogin: boolean;
  __isUnauthorized: boolean;
} & Record<string | symbol, boolean | undefined>;

function checkAnyAuthority(obj: AccessObjectType, filed: string) {
  const value = obj[filed];
  if (!isNil(value)) {
    return value;
  }
  if (filed.includes(',')) {
    const keys = filed.split(',');
    for (const key of keys) {
      const v = obj[key.trim()];
      if (!isNil(v)) {
        return v;
      }
    }
  }
  return undefined;
}

/**
 * @param authorities 权限列表，为 null 时表未登录
 */
export function getAccessObject(authorities?: any[]) {
  const authorityObj: any = {};
  authorities?.forEach((value) => {
    authorityObj[value] = true;
  });
  // console.log('当前登录用户 access', currentUser, authorityObj);
  const __isNotLogin = isNil(authorities);
  const __isLogin = !__isNotLogin;
  const __isAdmin = authorities?.includes('ROLE_ADMIN');
  const config: AccessObjectType = {
    __isLogin: __isLogin,
    __isAdmin: __isAdmin,
    __isNotLogin: __isNotLogin,
    __isUnauthorized: __isNotLogin,
    ...authorityObj,
    access: authorityObj,
    check: (s: string) =>
      checkAnyAuthority(config, s) ||
      (s === '__isLogin' && __isLogin) ||
      (s === '__isAdmin' && __isAdmin),
  };
  return new Proxy<AccessObjectType>(config, {
    get(obj, prop) {
      let value = obj[prop];
      if (value === undefined && typeof prop === 'string') {
        value = checkAnyAuthority(obj, prop);
        if (typeof value === 'boolean') {
          // 缓存这个结果
          obj[prop] = value;
        }
      }
      return !value ? authorities?.includes('ROLE_ADMIN') : value;
    },
    set(obj, prop, value) {
      obj[prop] = value;
      return true;
    },
  });
}
