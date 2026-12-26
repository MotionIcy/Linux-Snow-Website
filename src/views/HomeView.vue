<script setup lang="ts">
import mainBackground from '@/assets/img/Main.jpg'
import favicon from '@/assets/favicon.svg'

// 首页特性展示项
interface Feature {
  title: string
  description: string
  icon: string
}

// 桌面版本入口项
interface Destination {
  title: string
  subtitle: string
  description: string
  routeName: 'arctic' | 'antarctic' | 'plasma'
  icon: string
}

// 首页特性数据（文案直接使用中文）
const features: Feature[] = [
  {
    title: 'Ubuntu 26.04 LTS',
    description: '以 Ubuntu 26.04 LTS 为基础构建。',
    icon: 'mdi-package-variant',
  },
  {
    title: '开箱即用',
    description: '为日常使用准备好桌面环境，减少安装后的初始配置。',
    icon: 'mdi-desktop-classic',
  },
  {
    title: 'Flatpak 优先',
    description: '反对以 Snap 作为默认应用格式，桌面应用优先采用 Flatpak。',
    icon: 'mdi-storefront-outline',
  },
]

// 三个可下载版本的入口数据
const destinations: Destination[] = [
  {
    title: 'Arctic',
    subtitle: '北极版',
    description: '基于 GNOME，强调简洁的桌面层次、自然的操作流程与清晰的信息结构。',
    routeName: 'arctic',
    icon: 'mdi-snowflake',
  },
  {
    title: 'Antarctic',
    subtitle: '南极版',
    description: '基于 GNOME，提供直接、稳定且高效的桌面工作区与常用操作入口。',
    routeName: 'antarctic',
    icon: 'mdi-snowflake-variant',
  },
  {
    title: 'Plasma',
    subtitle: '等离版',
    description: '基于 KDE Plasma，以模块化组件、丰富选项和灵活布局打造个性化桌面。',
    routeName: 'plasma',
    icon: 'mdi-desktop-classic',
  },
]
</script>

<template>
  <div>
    <!-- 主视觉区：通过 CSS 变量传入背景图，内容覆盖在渐变遮罩之上 -->
    <section
      class="hero d-flex align-center"
      aria-labelledby="home-title"
      :style="{ '--hero-image': `url('${mainBackground}')` }"
    >
      <v-container class="hero-container">
        <v-row align="center" class="py-16">
          <!-- 左侧文案与操作按钮 -->
          <v-col cols="12" md="7" class="hero-copy">
            <v-chip color="primary" variant="tonal" class="hero-eyebrow mb-5">
              Ubuntu 26.04 LTS 桌面发行版
            </v-chip>
            <h1 id="home-title" class="hero-title">Linux Snow</h1>
            <p class="hero-subtitle mt-4">现代化新手友好的 Linux 发行版</p>
            <div class="d-flex flex-wrap ga-3 mt-6">
              <v-btn variant="text" :to="{ name: 'about' }">了解 Linux Snow</v-btn>
              <v-btn variant="flat" color="primary" :to="{ name: 'download' }">下载</v-btn>
            </div>
          </v-col>

          <!-- 右侧装饰性 Logo，屏幕阅读器忽略 -->
          <v-col cols="12" md="5" class="hero-visual d-flex justify-center" aria-hidden="true">
            <img :src="favicon" alt="" class="hero-logo" />
          </v-col>
        </v-row>
      </v-container>
    </section>
  </div>
</template>

<style scoped>
/* 主视觉容器：向上延伸覆盖 App Bar 后方，并裁剪背景动画溢出 */
.hero {
  position: relative;
  min-height: min(760px, 100svh);
  margin-top: calc(-1 * var(--v-layout-top, 64px));
  overflow: hidden;
  isolation: isolate;
}

/* 背景图层：左侧浅色渐变保证文案可读，右侧露出图片 */
.hero::before {
  position: absolute;
  z-index: -1;
  inset: 0;
  background-image:
    linear-gradient(
      90deg,
      rgba(var(--v-theme-background), 0.94) 0%,
      rgba(var(--v-theme-background), 0.8) 43%,
      rgba(var(--v-theme-background), 0.16) 100%
    ),
    var(--hero-image);
  background-position: center;
  background-size: cover;
  animation: backdrop-enter 1.4s cubic-bezier(0.2, 0.7, 0.2, 1) both;
  content: '';
}

/* 为顶部 App Bar 留出空间，避免内容被遮挡 */
.hero-container {
  padding-top: var(--v-layout-top, 64px);
}

/* 文案层级高于背景遮罩 */
.hero-copy {
  position: relative;
  z-index: 1;
}

/* 主标题与副标题字号随视口缩放 */
.hero-title {
  max-width: 580px;
  color: rgb(var(--v-theme-on-background));
  font-size: clamp(2.8rem, 5.2vw, 4.5rem);
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1.15;
  animation: text-enter 700ms ease-out 120ms both;
}

.hero-subtitle {
  max-width: 580px;
  color: rgba(var(--v-theme-on-background), 0.72);
  font-size: clamp(1rem, 1.6vw, 1.2rem);
  line-height: 1.8;
  animation: text-enter 700ms ease-out 260ms both;
}

.hero-eyebrow {
  animation: text-enter 700ms ease-out 60ms both;
  font-weight: 600;
  letter-spacing: 0.02em;
}

/* 数据统计区（当前模板中暂未使用），保留响应式样式 */
.hero-stats {
  max-width: 520px;
}

.hero-stats :deep(.v-col) {
  display: grid;
  gap: 0.15rem;
  min-width: 0;
  padding-right: 1.25rem;
  border-right: 1px solid rgba(var(--v-theme-on-background), 0.12);
}

.hero-stats :deep(.v-col:last-child) {
  border-right: 0;
}

.hero-stats strong {
  color: rgb(var(--v-theme-on-background));
  font-size: 1.05rem;
}

.hero-stats span {
  color: rgba(var(--v-theme-on-background), 0.64);
  font-size: 0.78rem;
  line-height: 1.35;
}

/* 右侧 Logo 容器：延迟 1 秒后开始循环上下浮动 */
.hero-visual {
  min-height: 360px;
  animation: logo-float 6s ease-in-out 1s infinite;
}

/* Logo 本身先播放入场动画，再交由外层容器执行浮动 */
.hero-logo {
  display: block;
  width: clamp(120px, 16vw, 190px);
  height: auto;
  animation: logo-enter 850ms cubic-bezier(0.2, 0.7, 0.2, 1) 120ms both;
}

/* 以下为首页后续内容区块的保留样式 */
.about-section {
  background: rgb(var(--v-theme-background));
  scroll-margin-top: calc(var(--v-layout-top, 64px) + 1rem);
}

.editions-section {
  background: rgb(var(--v-theme-surface));
}

.section-heading {
  max-width: 720px;
}

.section-title {
  color: rgb(var(--v-theme-on-surface));
  font-size: clamp(1.7rem, 3.5vw, 2.2rem);
  font-weight: 600;
  letter-spacing: -0.025em;
}

.section-description {
  color: rgba(var(--v-theme-on-surface), 0.68);
  line-height: 1.8;
}

.feature-card,
.edition-card {
  transition:
    transform 180ms ease,
    box-shadow 180ms ease;
  animation: card-reveal 650ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
  animation-delay: var(--card-delay, 80ms);
}

.feature-card:hover,
.edition-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(var(--v-theme-on-background), 0.08) !important;
}

.edition-subtitle {
  color: rgb(var(--v-theme-primary));
  font-weight: 600;
  letter-spacing: 0.02em;
}

/* 移动端：增强背景遮罩，将 Logo 缩小并放到右下角作为装饰 */
@media (max-width: 959px) {
  .hero::before {
    background-image:
      linear-gradient(
        90deg,
        rgba(var(--v-theme-background), 0.91),
        rgba(var(--v-theme-background), 0.75)
      ),
      var(--hero-image);
  }

  .hero-visual {
    position: absolute;
    right: -56px;
    bottom: -36px;
    width: 230px;
    min-height: 230px;
    opacity: 0.28;
    pointer-events: none;
  }

  .hero-logo {
    width: 115px;
  }
}

/* 用户偏好减少动态效果时关闭所有动画与过渡 */
@media (prefers-reduced-motion: reduce) {
  .hero::before,
  .hero-visual,
  .hero-logo,
  .hero-title,
  .hero-subtitle,
  .hero-eyebrow,
  .feature-card,
  .edition-card {
    animation: none;
  }

  .feature-card,
  .edition-card {
    transition: none;
  }
}

/* 背景图轻微缩放入场 */
@keyframes backdrop-enter {
  from {
    opacity: 0.7;
    transform: scale(1.035);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Logo 向上淡入 */
@keyframes logo-enter {
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.94);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* Logo 循环悬浮动画 */
@keyframes logo-float {
  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-7px);
  }
}

/* 卡片依次向上淡入 */
@keyframes card-reveal {
  from {
    opacity: 0;
    transform: translateY(16px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 文案向上淡入 */
@keyframes text-enter {
  from {
    opacity: 0;
    transform: translateY(12px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
