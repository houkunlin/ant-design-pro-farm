import { fetchOptions } from "@/utils/access-token";
import { ApiBaseCommonPublicKey } from "@/utils/ServerApi";
import smCrypto from 'sm-crypto';

/**
 * SM2 加密工具类（无缓存版本，每次加密都重新获取公钥）
 */
export class SM2Encryptor {
  /**
   * 从服务器获取 SM2 公钥
   */
  async fetchPublicKey(): Promise<string> {
    try {
      const response = await fetch(ApiBaseCommonPublicKey, fetchOptions()).then((res) => res.text());
      const publicKey = `${response ?? ''}`.trim();
      if (publicKey.length === 0) {
        throw new Error('获取SM2公钥失败');
      }
      return publicKey;
    } catch (error) {
      console.error('获取SM2公钥失败:', error);
      throw new Error('获取加密公钥失败');
    }
  }

  /**
   * 使用 SM2 加密文本（异步版本，每次加密都重新获取公钥）
   * @param text 需要加密的文本
   * @param publicKey 公钥（可选，如果不提供则每次重新获取最新公钥）
   * @returns 加密后的字符串，自动添加 04 前缀
   */
  async encryptAsync(text: string, publicKey?: string): Promise<string> {
    let key = publicKey;

    // 如果用户没有提供公钥，则每次重新获取最新公钥
    if (!key) {
      key = await this.fetchPublicKey();
    }

    try {
      // sm-crypto 的 sm2 加密方法，cipherMode 1 表示 C1C3C2 模式
      const encrypted = smCrypto.sm2.doEncrypt(text, key, 1);

      // 确保加密后的字符串以 04 开头（SM2 加密标准格式）
      if (!encrypted.startsWith('04')) {
        return `04${encrypted}`;
      }
      return encrypted;
    } catch (error) {
      console.error('SM2加密失败:', error);
      throw new Error('密码加密失败');
    }
  }
}

// 创建默认实例
const sm2Encryptor = new SM2Encryptor();

export default sm2Encryptor;
