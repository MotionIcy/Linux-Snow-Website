import { ref } from 'vue'

export type Locale = 'zh' | 'en'

const messages = {
  zh: {
    'nav.home': '首页',
    'nav.arctic': 'Arctic',
    'nav.antarctic': 'Antarctic',
    'nav.plasma': 'Plasma',
    'nav.about': '关于',
    'nav.links': '链接',
    'nav.download': '下载',
    'nav.openMenu': '打开菜单',
    'language.select': '选择语言',
    'home.title': 'Linux Snow',
    'home.subtitle': '现代化新手友好的 Linux 发行版',
    'home.explore.heading': '探索 Linux Snow',
    'home.explore.subtitle': '选择一个方向，开始探索。',
    'destination.arctic.title': 'Arctic',
    'destination.arctic.subtitle': '北极主题',
    'destination.arctic.description': '探索 Linux Snow 的北极主题页面。',
    'destination.antarctic.title': 'Antarctic',
    'destination.antarctic.subtitle': '南极主题',
    'destination.antarctic.description': '探索 Linux Snow 的南极主题页面。',
    'destination.plasma.title': 'Plasma',
    'destination.plasma.subtitle': 'KDE 桌面',
    'destination.plasma.description': '了解 KDE Plasma 桌面体验。',
    'destination.action': '了解更多',
    'page.arctic.title': 'Arctic',
    'page.antarctic.title': 'Antarctic',
    'page.plasma.title': 'KDE Plasma',
    'notFound.message': '抱歉，找不到你访问的页面。',
    'notFound.home': '返回首页',
  },
  en: {
    'nav.home': 'Home',
    'nav.arctic': 'Arctic',
    'nav.antarctic': 'Antarctic',
    'nav.plasma': 'Plasma',
    'nav.about': 'About',
    'nav.links': 'Links',
    'nav.download': 'Download',
    'nav.openMenu': 'Open navigation menu',
    'language.select': 'Select language',
    'home.title': 'Linux Snow',
    'home.subtitle': 'A modern, beginner-friendly Linux distribution',
    'home.explore.heading': 'Explore Linux Snow',
    'home.explore.subtitle': 'Choose a destination to start exploring.',
    'destination.arctic.title': 'Arctic',
    'destination.arctic.subtitle': 'Arctic theme',
    'destination.arctic.description': 'Explore the Arctic theme in Linux Snow.',
    'destination.antarctic.title': 'Antarctic',
    'destination.antarctic.subtitle': 'Antarctic theme',
    'destination.antarctic.description': 'Explore the Antarctic theme in Linux Snow.',
    'destination.plasma.title': 'Plasma',
    'destination.plasma.subtitle': 'KDE desktop',
    'destination.plasma.description': 'Discover the KDE Plasma desktop experience.',
    'destination.action': 'Learn more',
    'page.arctic.title': 'Arctic',
    'page.antarctic.title': 'Antarctic',
    'page.plasma.title': 'KDE Plasma',
    'notFound.message': "Sorry, we couldn't find the page you're looking for.",
    'notFound.home': 'Back to home',
  },
} as const

export type TranslationKey = keyof typeof messages.zh

export const locale = ref<Locale>('zh')

export function t(key: TranslationKey): string {
  return messages[locale.value][key]
}

export function setLocale(nextLocale: Locale): void {
  locale.value = nextLocale
  if (typeof document !== 'undefined') {
    document.documentElement.lang = locale.value === 'zh' ? 'zh-CN' : 'en'
  }
}
