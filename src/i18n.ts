import { ref } from 'vue'
import en from '@/locales/en'
import zh, { type TranslationKey } from '@/locales/zh'

export type { TranslationKey }

export type Locale = 'zh' | 'en'

const messages: Record<Locale, Record<TranslationKey, string>> = { zh, en }

export const locale = ref<Locale>('zh')

export function t(key: TranslationKey): string {
  return messages[locale.value][key]
}

function syncDocumentLang(nextLocale: Locale): void {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = nextLocale === 'zh' ? 'zh-CN' : 'en'
  }
}

export function setLocale(nextLocale: Locale): void {
  locale.value = nextLocale
  syncDocumentLang(nextLocale)
}

syncDocumentLang(locale.value)
