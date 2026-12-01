import isNil from "@/utils/lodash/isNil";
import { fetchOptions } from "@/utils/access-token";
import { ApiBaseCommonPublicKey } from "@/utils/ServerApi";
import JSEncrypt from 'jsencrypt';

/**
 * 获取 RSA 公钥
 */
export async function getPublicKey(): Promise<string> {
  const publicKey = await fetch(ApiBaseCommonPublicKey, fetchOptions()).then((res) => res.text());
  if (isNil(publicKey) || publicKey.trim().length === 0) {
    throw new Error('公钥加载失败，请联系系统管理员');
  }
  return publicKey;
}

/**
 * 使用 RSA 公钥加密明文（如登录密码）
 * @param plainText 明文
 */
export async function encryptPlainText(plainText: string) {
  const publicKey = await getPublicKey();
  const encrypt = new JSEncrypt();
  encrypt.setPublicKey(publicKey);
  return encrypt.encrypt(plainText) as string;
}

/**
 * 使用 RSA 公钥加密对象中的指定字段
 * @param values 表单对象
 * @param picks 需要加密的字段名，默认全部
 */
export async function encryptValues(values: any, picks: string[] = Object.keys(values)) {
  const publicKey = await getPublicKey();
  const encrypt = new JSEncrypt();
  encrypt.setPublicKey(publicKey);
  const result = { ...values };
  for (const key of picks) {
    result[key] = encrypt.encrypt(result[key]) as string;
  }
  return result;
}
