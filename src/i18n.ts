import { ref } from 'vue'

export type Locale = 'zh' | 'en'

const zh = {
  'nav.home': '首页',
  'nav.arctic': 'Arctic',
  'nav.antarctic': 'Antarctic',
  'nav.plasma': 'Plasma',
  'nav.about': '关于',
  'nav.links': '链接',
  'nav.download': '下载',
  'nav.links.repository': '项目仓库',
  'nav.links.issues': '问题反馈',
  'nav.openMenu': '打开菜单',
  'language.select': '选择语言',
  'home.title': 'Linux Snow',
  'home.subtitle': '现代化新手友好的 Linux 发行版',
  'home.eyebrow': 'Ubuntu 26.04 LTS 桌面发行版',
  'home.discover': '了解 Linux Snow',
  'home.stats.editions': '个桌面版本',
  'home.stats.base': '长期支持基础',
  'home.stats.packages': 'Flatpak 优先',
  'home.about.title': 'Linux Snow 是什么',
  'home.about.description':
    'Linux Snow 基于 Ubuntu 26.04 LTS，提供 Arctic、Antarctic 与 Plasma 三个版本。目标是友好、现代、开箱即用，并坚持 Flatpak 优先，不以 Snap 作为默认应用格式。',
  'home.feature.base.title': 'Ubuntu 26.04 LTS',
  'home.feature.base.description': '以 Ubuntu 26.04 LTS 为基础构建。',
  'home.feature.ready.title': '开箱即用',
  'home.feature.ready.description': '为日常使用准备好桌面环境，减少安装后的初始配置。',
  'home.feature.flatpak.title': 'Flatpak 优先',
  'home.feature.flatpak.description': '反对以 Snap 作为默认应用格式，桌面应用优先采用 Flatpak。',
  'home.feature.base.icon': 'mdi-package-variant',
  'home.feature.ready.icon': 'mdi-desktop-classic',
  'home.feature.flatpak.icon': 'mdi-storefront-outline',
  'home.explore.heading': '选择你的版本',
  'home.explore.subtitle': '三个设计明确的桌面版本，选择最适合你的使用方式。',
  'destination.arctic.title': 'Arctic',
  'destination.arctic.subtitle': 'GNOME · 自然流畅',
  'destination.arctic.description': '基于 GNOME，强调简洁的桌面层次、自然的操作流程与清晰的信息结构。',
  'destination.antarctic.title': 'Antarctic',
  'destination.antarctic.subtitle': 'GNOME · 高效务实',
  'destination.antarctic.description': '基于 GNOME，提供直接、稳定且高效的桌面工作区与常用操作入口。',
  'destination.plasma.title': 'Plasma',
  'destination.plasma.subtitle': 'KDE Plasma · 灵活定制',
  'destination.plasma.description': '基于 KDE Plasma，以模块化组件、丰富选项和灵活布局打造个性化桌面。',
  'destination.arctic.icon': 'mdi-snowflake',
  'destination.antarctic.icon': 'mdi-snowflake-variant',
  'destination.plasma.icon': 'mdi-desktop-classic',
  'destination.action': '了解更多',
  'page.arctic.title': 'Arctic',
  'page.antarctic.title': 'Antarctic',
  'page.plasma.title': 'KDE Plasma',
  'page.about.title': '关于 Linux Snow',
  'page.about.description':
    'Linux Snow 是基于 Ubuntu 26.04 LTS 的现代化桌面发行版，提供适合不同使用习惯的版本。',
  'page.download.title': '下载 Linux Snow',
  'page.download.description': '选择适合你的 Linux Snow 版本，开始体验新的桌面环境。',
  'page.download.comingSoon': '下载镜像即将开放。',
  'notFound.message': '抱歉，找不到你访问的页面。',
  'notFound.home': '返回首页',
} as const

export type TranslationKey = keyof typeof zh

const en: Record<TranslationKey, string> = {
  'nav.home': 'Home',
  'nav.arctic': 'Arctic',
  'nav.antarctic': 'Antarctic',
  'nav.plasma': 'Plasma',
  'nav.about': 'About',
  'nav.links': 'Links',
  'nav.download': 'Download',
  'nav.links.repository': 'Repository',
  'nav.links.issues': 'Report an issue',
  'nav.openMenu': 'Open navigation menu',
  'language.select': 'Select language',
  'home.title': 'Linux Snow',
  'home.subtitle': 'A modern, beginner-friendly Linux distribution',
  'home.eyebrow': 'Ubuntu 26.04 LTS desktop distribution',
  'home.discover': 'About Linux Snow',
  'home.stats.editions': 'desktop editions',
  'home.stats.base': 'long-term support',
  'home.stats.packages': 'Flatpak-first',
  'home.about.title': 'What is Linux Snow?',
  'home.about.description':
    'Linux Snow is based on Ubuntu 26.04 LTS and comes in three editions: Arctic, Antarctic, and Plasma. It aims to be friendly, modern, and ready to use, with Flatpak preferred over Snap for desktop apps.',
  'home.feature.base.title': 'Ubuntu 26.04 LTS',
  'home.feature.base.description': 'Built on Ubuntu 26.04 LTS.',
  'home.feature.ready.title': 'Ready to use',
  'home.feature.ready.description':
    'A desktop prepared for everyday use, with less initial setup after installation.',
  'home.feature.flatpak.title': 'Flatpak first',
  'home.feature.flatpak.description':
    'Snap is not the default app format; Flatpak is preferred for desktop apps.',
  'home.feature.base.icon': 'mdi-package-variant',
  'home.feature.ready.icon': 'mdi-desktop-classic',
  'home.feature.flatpak.icon': 'mdi-storefront-outline',
  'home.explore.heading': 'Choose an edition',
  'home.explore.subtitle':
    'Three purpose-built desktop editions for different ways of working.',
  'destination.arctic.title': 'Arctic',
  'destination.arctic.subtitle': 'GNOME · Natural and fluid',
  'destination.arctic.description':
    'Built on GNOME, with clear desktop hierarchy, natural workflows, and concise information structure.',
  'destination.antarctic.title': 'Antarctic',
  'destination.antarctic.subtitle': 'GNOME · Efficient and practical',
  'destination.antarctic.description':
    'Built on GNOME, offering a direct, stable, and efficient workspace with convenient access to daily tools.',
  'destination.plasma.title': 'Plasma',
  'destination.plasma.subtitle': 'KDE Plasma · Flexible',
  'destination.plasma.description':
    'Built on KDE Plasma, with modular components, extensive options, and flexible layouts for a personal desktop.',
  'destination.arctic.icon': 'mdi-snowflake',
  'destination.antarctic.icon': 'mdi-snowflake-variant',
  'destination.plasma.icon': 'mdi-desktop-classic',
  'destination.action': 'Learn more',
  'page.arctic.title': 'Arctic',
  'page.antarctic.title': 'Antarctic',
  'page.plasma.title': 'KDE Plasma',
  'page.about.title': 'About Linux Snow',
  'page.about.description':
    'Linux Snow is a modern desktop distribution based on Ubuntu 26.04 LTS, with editions for different workflows.',
  'page.download.title': 'Download Linux Snow',
  'page.download.description':
    'Choose a Linux Snow edition and start using the new desktop environment.',
  'page.download.comingSoon': 'Download images will be available soon.',
  'notFound.message': "Sorry, we couldn't find the page you're looking for.",
  'notFound.home': 'Back to home',
}

const messages = { zh, en }

export const locale = ref<Locale>('zh')

export function t(key: TranslationKey): string {
  return messages[locale.value][key]
}

export function setLocale(nextLocale: Locale): void {
  locale.value = nextLocale

  if (typeof document !== 'undefined') {
    document.documentElement.lang = nextLocale === 'zh' ? 'zh-CN' : 'en'
  }
}
