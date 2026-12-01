/**
 * 系统服务的请求上下文路径，请求前缀。
 *
 * 运行时值由 farm.config.ts 的 compilation.define 注入，默认空字符串。
 */
declare const SYSTEM_CONTEXT_PATH: string;

declare module 'sm-crypto' {
  interface Sm4Options {
    padding?: 'pkcs#5' | 'pkcs#7' | 'none';
    mode?: 'cbc' | 'ecb';
    iv?: string | number[];
    output?: 'string' | 'array';
  }

  interface Sm2KeyPair {
    publicKey: string;
    privateKey: string;
  }

  const smCrypto: {
    sm2: {
      generateKeyPairHex(): Sm2KeyPair;
      doEncrypt(msg: string | number[], publicKey: string, cipherMode?: 0 | 1): string;
      doDecrypt(
        encryptData: string,
        privateKey: string,
        cipherMode?: 0 | 1,
        options?: { output?: 'string' | 'array' },
      ): string | number[];
    };
    sm4: {
      encrypt(input: string | number[], key: string | number[], options?: Sm4Options): string;
      decrypt(input: string | number[], key: string | number[], options?: Sm4Options): string;
    };
    sm3: {
      (input: string | number[], options?: { mode?: 'hmac'; key?: string | number[] }): string;
    };
  };

  export = smCrypto;
}
