import type { RouteLocationRaw } from 'vue-router'
import type { Locale, TranslationKey } from '@/i18n'

export interface NavItem {
  title: TranslationKey
  to: RouteLocationRaw
}

export interface ExternalLink {
  title: TranslationKey
  href: string
  icon: string
}

export interface LanguageOption {
  value: Locale
  title: string
}

export const tabs: NavItem[] = [
  { title: 'nav.home', to: { name: 'home' } },
  { title: 'nav.arctic', to: { name: 'arctic' } },
  { title: 'nav.antarctic', to: { name: 'antarctic' } },
  { title: 'nav.plasma', to: { name: 'plasma' } },
]

export const menuLinks: NavItem[] = [
  ...tabs,
  { title: 'nav.about', to: { name: 'about' } },
  { title: 'nav.download', to: { name: 'download' } },
]

export const externalLinks: ExternalLink[] = [
  {
    title: 'nav.links.repository',
    href: 'https://github.com/MotionIcy/Linux-Snow-Website',
    icon: 'mdi-github',
  },
  {
    title: 'nav.links.issues',
    href: 'https://github.com/MotionIcy/Linux-Snow-Website/issues',
    icon: 'mdi-bug-outline',
  },
]

export const languages: LanguageOption[] = [
  { value: 'zh', title: '简体中文' },
  { value: 'en', title: 'English' },
]
