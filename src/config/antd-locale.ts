import type { Locale } from 'antd/es/locale';
import zhCN from 'antd/locale/zh_CN';
import 'dayjs/locale/bn';
import 'dayjs/locale/en';
import 'dayjs/locale/fa';
import 'dayjs/locale/id';
import 'dayjs/locale/ja';
import 'dayjs/locale/pt-br';
import 'dayjs/locale/zh-cn';
import 'dayjs/locale/zh-tw';

/**
 * 支持的语言及对应的 dayjs/RTL 配置。
 *
 * antd locale 不在这里静态引入，避免 8 种语言全部进入首屏 bundle。
 */
export const LANGUAGE_OPTIONS = [
  {
    key: 'zh-CN',
    label: '简体中文',
    dayjs: 'zh-cn',
    direction: 'ltr',
  },
  {
    key: 'zh-TW',
    label: '繁體中文',
    dayjs: 'zh-tw',
    direction: 'ltr',
  },
  {
    key: 'en-US',
    label: 'English',
    dayjs: 'en',
    direction: 'ltr',
  },
  {
    key: 'ja-JP',
    label: '日本語',
    dayjs: 'ja',
    direction: 'ltr',
  },
  {
    key: 'pt-BR',
    label: 'Português',
    dayjs: 'pt-br',
    direction: 'ltr',
  },
  {
    key: 'id-ID',
    label: 'Bahasa Indonesia',
    dayjs: 'id',
    direction: 'ltr',
  },
  {
    key: 'bn-BD',
    label: 'বাংলা',
    dayjs: 'bn',
    direction: 'ltr',
  },
  {
    key: 'fa-IR',
    label: 'فارسی',
    dayjs: 'fa',
    direction: 'rtl',
  },
] as const;

export type SupportedLanguage = (typeof LANGUAGE_OPTIONS)[number]['key'];

export const DEFAULT_LANGUAGE: SupportedLanguage = 'zh-CN';

export const SUPPORTED_LANGUAGES: string[] = LANGUAGE_OPTIONS.map((item) => item.key);

const antdLocaleLoaders: Partial<
  Record<SupportedLanguage, () => Promise<{ default: Locale }>>
> = {
  'zh-TW': () => import('antd/locale/zh_TW'),
  'en-US': () => import('antd/locale/en_US'),
  'ja-JP': () => import('antd/locale/ja_JP'),
  'pt-BR': () => import('antd/locale/pt_BR'),
  'id-ID': () => import('antd/locale/id_ID'),
  'bn-BD': () => import('antd/locale/bn_BD'),
  'fa-IR': () => import('antd/locale/fa_IR'),
};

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

/**
 * 同步获取默认 antd locale，用于首屏占位。
 */
export function getDefaultAntdLocale(): Locale {
  return zhCN;
}

/**
 * 按语言动态加载 antd locale。
 */
export async function loadAntdLocale(language?: string): Promise<Locale> {
  const languageItem = findLanguage(language) ?? LANGUAGE_OPTIONS[0];
  if (languageItem.key === DEFAULT_LANGUAGE) {
    return zhCN;
  }

  const loader = antdLocaleLoaders[languageItem.key];
  if (!loader) {
    return zhCN;
  }

  const module = await loader();
  return module.default;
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
