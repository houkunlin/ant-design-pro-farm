import { describe, expect, it } from 'vitest';
import {
  getAntdLocale,
  getDayjsLocale,
  getDirection,
  normalizeLanguage,
} from './antd-locale';

describe('normalizeLanguage', () => {
  it('保留受支持的语言', () => {
    expect(normalizeLanguage('fa-IR')).toBe('fa-IR');
    expect(normalizeLanguage('zh-TW')).toBe('zh-TW');
  });

  it('把基础语言映射到默认区域', () => {
    expect(normalizeLanguage('en')).toBe('en-US');
    expect(normalizeLanguage('zh')).toBe('zh-CN');
  });

  it('未知语言回退到 zh-CN', () => {
    expect(normalizeLanguage('fr-FR')).toBe('zh-CN');
    expect(normalizeLanguage(undefined)).toBe('zh-CN');
  });
});

describe('locale mapping', () => {
  it('返回 antd locale', () => {
    expect(getAntdLocale('zh-CN')).toBeTruthy();
    expect(getAntdLocale('en-US')).toBeTruthy();
  });

  it('返回 dayjs locale', () => {
    expect(getDayjsLocale('zh-CN')).toBe('zh-cn');
    expect(getDayjsLocale('pt-BR')).toBe('pt-br');
    expect(getDayjsLocale('fa-IR')).toBe('fa');
  });

  it('fa-IR 使用 RTL，其余默认 LTR', () => {
    expect(getDirection('fa-IR')).toBe('rtl');
    expect(getDirection('en-US')).toBe('ltr');
    expect(getDirection('unknown')).toBe('ltr');
  });
});
