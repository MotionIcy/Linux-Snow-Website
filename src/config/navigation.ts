import type { RouteLocationRaw } from 'vue-router'

export interface NavItem {
  title: string
  to: RouteLocationRaw
}

export interface ExternalLink {
  title: string
  href: string
  icon: string
}

export interface LanguageOption {
  value: 'zh' | 'en'
  title: string
}

export const tabs: NavItem[] = [
  { title: '首页', to: { name: 'home' } },
  { title: 'Arctic', to: { name: 'arctic' } },
  { title: 'Antarctic', to: { name: 'antarctic' } },
  { title: 'Plasma', to: { name: 'plasma' } },
]

export const menuLinks: NavItem[] = [
  ...tabs,
  { title: '关于', to: { name: 'about' } },
  { title: '下载', to: { name: 'download' } },
]

export const externalLinks: ExternalLink[] = [
  {
    title: '项目仓库',
    href: 'https://github.com/MotionIcy/Linux-Snow-Website',
    icon: 'mdi-github',
  },
  {
    title: '问题反馈',
    href: 'https://github.com/MotionIcy/Linux-Snow-Website/issues',
    icon: 'mdi-bug-outline',
  },
]

export const languages: LanguageOption[] = [
  { value: 'zh', title: '简体中文' },
  { value: 'en', title: 'English' },
]
