import type { RouteLocationRaw } from 'vue-router'

// 导航项：title 为直接展示的中文文案，to 支持命名路由或路径对象
export interface NavItem {
  title: string
  to: RouteLocationRaw
}

// 外部链接：用于桌面端「链接」下拉菜单和移动端抽屉
export interface ExternalLink {
  title: string
  href: string
  icon: string
}

// 语言选项：仅保留切换 UI，当前固定显示简体中文
export interface LanguageOption {
  value: 'zh' | 'en'
  title: string
}

// 桌面端顶部栏中间显示的主要导航
export const tabs: NavItem[] = [
  { title: '首页', to: { name: 'home' } },
  { title: 'Arctic', to: { name: 'arctic' } },
  { title: 'Antarctic', to: { name: 'antarctic' } },
  { title: 'Plasma', to: { name: 'plasma' } },
]

// 移动端抽屉菜单：包含主要导航以及「关于」「下载」
export const menuLinks: NavItem[] = [
  ...tabs,
  { title: '关于', to: { name: 'about' } },
  { title: '下载', to: { name: 'download' } },
]

// 指向项目 GitHub 的外部链接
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

// 语言菜单的展示项；英文选项仅作为界面占位保留
export const languages: LanguageOption[] = [
  { value: 'zh', title: '简体中文' },
  { value: 'en', title: 'English' },
]
