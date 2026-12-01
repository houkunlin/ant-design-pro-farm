import { describe, expect, it } from 'vitest';
import {
  decryptEnvelope,
  decryptEnvelopeObject,
  encryptEnvelope,
  encryptEnvelopeObject,
} from './envelope';
import smCrypto from 'sm-crypto';

describe('digital envelope (SM2 + SM4 + SM3 + HMAC)', () => {
  const keyPair = smCrypto.sm2.generateKeyPairHex();

  it('字符串加解密往返一致', () => {
    const plainText = '你好，国密数字信封 hello world';
    const envelope = encryptEnvelope(plainText, keyPair.publicKey);

    expect(envelope.encryptedKey).toBeTruthy();
    expect(envelope.cipherText).toBeTruthy();
    expect(envelope.hmac).toBeTruthy();

    expect(decryptEnvelope(envelope, keyPair.privateKey)).toBe(plainText);
  });

  it('对象加解密往返一致', () => {
    const obj = { username: 'admin', password: '123456', ts: 1796133200000 };
    const envelope = encryptEnvelopeObject(obj, keyPair.publicKey);
    expect(decryptEnvelopeObject(envelope, keyPair.privateKey)).toEqual(obj);
  });

  it('篡改密文后 HMAC 校验失败', () => {
    const envelope = encryptEnvelope('secret-data', keyPair.publicKey);
    // 用另一个信封的密文替换，模拟密文被篡改
    const other = encryptEnvelope('other-data', keyPair.publicKey);
    expect(() =>
      decryptEnvelope({ ...envelope, cipherText: other.cipherText }, keyPair.privateKey),
    ).toThrow('数据完整性校验未通过');
  });

  it('篡改 HMAC 后校验失败', () => {
    const envelope = encryptEnvelope('secret-data', keyPair.publicKey);
    expect(() =>
      decryptEnvelope({ ...envelope, hmac: '0'.repeat(envelope.hmac.length) }, keyPair.privateKey),
    ).toThrow('数据完整性校验未通过');
  });

  it('错误私钥解密失败', () => {
    const envelope = encryptEnvelope('secret-data', keyPair.publicKey);
    const wrongKeyPair = smCrypto.sm2.generateKeyPairHex();
    expect(() => decryptEnvelope(envelope, wrongKeyPair.privateKey)).toThrow();
  });
});
