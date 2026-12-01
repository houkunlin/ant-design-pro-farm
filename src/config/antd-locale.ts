import type { Locale } from 'antd/es/locale';
import bnBD from 'antd/locale/bn_BD';
import enUS from 'antd/locale/en_US';
import faIR from 'antd/locale/fa_IR';
import idID from 'antd/locale/id_ID';
import jaJP from 'antd/locale/ja_JP';
import ptBR from 'antd/locale/pt_BR';
import zhCN from 'antd/locale/zh_CN';
import zhTW from 'antd/locale/zh_TW';
import 'dayjs/locale/bn';
import 'dayjs/locale/en';
import 'dayjs/locale/fa';
import 'dayjs/locale/id';
import 'dayjs/locale/ja';
import 'dayjs/locale/pt-br';
import 'dayjs/locale/zh-cn';
import 'dayjs/locale/zh-tw';

/**
 * 支持的语言及对应的 antd/dayjs/RTL 配置。
 */
export const LANGUAGE_OPTIONS = [
  {
    key: 'zh-CN',
    label: '简体中文',
    antd: zhCN,
    dayjs: 'zh-cn',
    direction: 'ltr',
  },
  {
    key: 'zh-TW',
    label: '繁體中文',
    antd: zhTW,
    dayjs: 'zh-tw',
    direction: 'ltr',
  },
  {
    key: 'en-US',
    label: 'English',
    antd: enUS,
    dayjs: 'en',
    direction: 'ltr',
  },
  {
    key: 'ja-JP',
    label: '日本語',
    antd: jaJP,
    dayjs: 'ja',
    direction: 'ltr',
  },
  {
    key: 'pt-BR',
    label: 'Português',
    antd: ptBR,
    dayjs: 'pt-br',
    direction: 'ltr',
  },
  {
    key: 'id-ID',
    label: 'Bahasa Indonesia',
    antd: idID,
    dayjs: 'id',
    direction: 'ltr',
  },
  {
    key: 'bn-BD',
    label: 'বাংলা',
    antd: bnBD,
    dayjs: 'bn',
    direction: 'ltr',
  },
  {
    key: 'fa-IR',
    label: 'فارسی',
    antd: faIR,
    dayjs: 'fa',
    direction: 'rtl',
  },
] as const;

export type SupportedLanguage = (typeof LANGUAGE_OPTIONS)[number]['key'];

export const DEFAULT_LANGUAGE: SupportedLanguage = 'zh-CN';

export const SUPPORTED_LANGUAGES: string[] = LANGUAGE_OPTIONS.map((item) => item.key);

function findLanguage(language?: string) {
  if (!language) {
    return undefined;
  }

  const normalized = language.toLowerCase();
  const exact = LANGUAGE_OPTIONS.find((item) => item.key.toLowerCase() === normalized);
  if (exact) {
    return exact;
  }

  const base = normalized.split('-')[0];
  return LANGUAGE_OPTIONS.find((item) => item.key.toLowerCase().split('-')[0] === base);
}

/**
 * 把浏览器检测到的语言归一化为项目支持的语言。
 * 例如 en -> en-US，zh -> zh-CN。
 */
export function normalizeLanguage(language?: string): SupportedLanguage {
  return findLanguage(language)?.key ?? DEFAULT_LANGUAGE;
}

export function getAntdLocale(language?: string): Locale {
  return (findLanguage(language) ?? LANGUAGE_OPTIONS[0]).antd;
}

export function getDayjsLocale(language?: string): string {
  return (findLanguage(language) ?? LANGUAGE_OPTIONS[0]).dayjs;
}

export function getDirection(language?: string): 'ltr' | 'rtl' {
  return (findLanguage(language) ?? LANGUAGE_OPTIONS[0]).direction;
}

export function isRTL(language?: string) {
  return getDirection(language) === 'rtl';
}
