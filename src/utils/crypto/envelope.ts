import { fetchOptions } from "@/utils/access-token";
import { ApiBaseCommonPublicKey } from "@/utils/ServerApi";
import smCrypto from 'sm-crypto';

/**
 * 国密数字信封结构。
 *
 * 流程：
 * 1. 随机生成 SM4 会话密钥（key + IV）
 * 2. 使用 SM4-CBC 加密业务数据
 * 3. 使用 SM2 公钥加密会话密钥（key + IV），保证只有持有对应 SM2 私钥的一方才能解开
 * 4. 使用 HMAC-SM3 对密文做完整性/身份校验
 */
export interface DigitalEnvelope {
  /** SM2 加密后的会话密钥（SM4 key + IV 共 32 字节），base64 编码的 hex 串 */
  encryptedKey: string;
  /** SM4-CBC 密文，base64 编码的 hex 串 */
  cipherText: string;
  /** HMAC-SM3 摘要（hex 串），用于校验密文完整性 */
  hmac: string;
}

function randomBytesHex(length: number): string {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join('');
}

function hexToBytes(hex: string): number[] {
  const bytes: number[] = [];
  for (let i = 0; i < hex.length; i += 2) {
    bytes.push(parseInt(hex.substring(i, i + 2), 16));
  }
  return bytes;
}

function bytesToHex(bytes: number[]): string {
  return bytes.map((b) => b.toString(16).padStart(2, '0')).join('');
}

function hexToBase64(hex: string): string {
  if (!hex) {
    return '';
  }
  const bytes = hexToBytes(hex);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, bytes.slice(i, i + chunk));
  }
  return btoa(binary);
}

function base64ToHex(base64: string): string {
  const binary = atob(base64);
  let hex = '';
  for (let i = 0; i < binary.length; i++) {
    const h = binary.charCodeAt(i).toString(16);
    hex += h.length === 1 ? '0' + h : h;
  }
  return hex;
}

/**
 * 使用国密数字信封加密数据。
 * @param plainText 明文（字符串）
 * @param sm2PublicKey SM2 公钥（hex 串）
 */
export function encryptEnvelope(plainText: string, sm2PublicKey: string): DigitalEnvelope {
  // 1. 随机生成 SM4 会话密钥与 IV
  const keyHex = randomBytesHex(16);
  const ivHex = randomBytesHex(16);

  // 2. SM4-CBC 加密数据，输出 hex 串
  const cipherTextHex = smCrypto.sm4.encrypt(plainText, hexToBytes(keyHex), {
    mode: 'cbc',
    iv: hexToBytes(ivHex),
    padding: 'pkcs#7',
  });

  // 3. SM2 加密会话密钥（key + IV 共 32 字节），输出 hex 串
  const sessionKeyBytes = [...hexToBytes(keyHex), ...hexToBytes(ivHex)];
  const encryptedKeyHex = smCrypto.sm2.doEncrypt(sessionKeyBytes, sm2PublicKey, 1);

  // 4. HMAC-SM3 对密文做完整性校验
  const hmac = smCrypto.sm3(cipherTextHex, { mode: 'hmac', key: keyHex });

  return {
    encryptedKey: hexToBase64(encryptedKeyHex),
    cipherText: hexToBase64(cipherTextHex),
    hmac,
  };
}

/**
 * 使用国密数字信封解密数据。
 * 会先校验 HMAC-SM3 摘要，校验失败抛出异常。
 * @param envelope 数字信封
 * @param sm2PrivateKey SM2 私钥（hex 串）
 */
export function decryptEnvelope(envelope: DigitalEnvelope, sm2PrivateKey: string): string {
  const cipherTextHex = base64ToHex(envelope.cipherText);
  const encryptedKeyHex = base64ToHex(envelope.encryptedKey);

  // 1. SM2 解密会话密钥，得到 key + IV（字节数组）
  const sessionKeyBytes = smCrypto.sm2.doDecrypt(encryptedKeyHex, sm2PrivateKey, 1, {
    output: 'array',
  }) as number[];
  if (!Array.isArray(sessionKeyBytes) || sessionKeyBytes.length !== 32) {
    throw new Error('数字信封解密失败：会话密钥非法');
  }
  const keyHex = bytesToHex(sessionKeyBytes.slice(0, 16));
  const ivHex = bytesToHex(sessionKeyBytes.slice(16, 32));

  // 2. 校验 HMAC-SM3 摘要，防止密文被篡改
  const expectedHmac = smCrypto.sm3(cipherTextHex, { mode: 'hmac', key: keyHex });
  if (expectedHmac !== envelope.hmac) {
    throw new Error('数字信封校验失败：数据完整性校验未通过');
  }

  // 3. SM4-CBC 解密
  return smCrypto.sm4.decrypt(cipherTextHex, hexToBytes(keyHex), {
    mode: 'cbc',
    iv: hexToBytes(ivHex),
    padding: 'pkcs#7',
  });
}

/**
 * 数字信封加密对象（内部转为 JSON 字符串）。
 * @param obj 待加密对象
 * @param sm2PublicKey SM2 公钥
 */
export function encryptEnvelopeObject(obj: unknown, sm2PublicKey: string): DigitalEnvelope {
  return encryptEnvelope(JSON.stringify(obj), sm2PublicKey);
}

/**
 * 数字信封解密为对象。
 * @param envelope 数字信封
 * @param sm2PrivateKey SM2 私钥
 */
export function decryptEnvelopeObject<T = any>(envelope: DigitalEnvelope, sm2PrivateKey: string): T {
  return JSON.parse(decryptEnvelope(envelope, sm2PrivateKey)) as T;
}

/**
 * 从服务器获取 SM2 公钥并加密（便捷方法，适合登录等一次性加密场景）。
 * @param plainText 明文
 */
export async function encryptEnvelopeWithRemoteKey(plainText: string): Promise<DigitalEnvelope> {
  const publicKey = await fetch(ApiBaseCommonPublicKey, fetchOptions()).then((res) => res.text());
  if (!publicKey || publicKey.trim().length === 0) {
    throw new Error('公钥加载失败，请联系系统管理员');
  }
  return encryptEnvelope(plainText, publicKey.trim());
}
