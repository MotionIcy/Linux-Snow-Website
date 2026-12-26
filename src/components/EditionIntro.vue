<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps<{
  // 版本名，例如 Arctic / Antarctic / Plasma
  edition: string
  // 版本简介
  description: string
  // 当前版本强调色，用于标题、色块和左侧背景光
  accent: string
  // 当前版本的 Linux Snow 完整标识
  logo: string
  // 当前版本的圆环图标
  icon: string
}>()

// 章节根节点，进入视口时再触发标题动画，避免用户还没看到就已经播完
const sectionRef = ref<HTMLElement | null>(null)
const isVisible = ref(false)

let observer: IntersectionObserver | undefined

onMounted(() => {
  if (!sectionRef.value) return

  observer = new IntersectionObserver(
    (entries) => {
      if (entries[0]?.isIntersecting) {
        isVisible.value = true
        // 标题动画只播放一次
        observer?.disconnect()
      }
    },
    { threshold: 0.35 },
  )

  observer.observe(sectionRef.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
})

// 把 #RRGGBB 转成 "R, G, B"，方便在 rgba() 中复用
const accentRgb = computed(() => {
  const hex = props.accent.replace('#', '')
  if (!/^[0-9a-fA-F]{6}$/.test(hex)) return '57, 201, 138'

  const red = Number.parseInt(hex.slice(0, 2), 16)
  const green = Number.parseInt(hex.slice(2, 4), 16)
  const blue = Number.parseInt(hex.slice(4, 6), 16)
  return `${red}, ${green}, ${blue}`
})

const sectionStyle = computed(() => ({
  '--edition-accent': props.accent,
  '--edition-accent-rgb': accentRgb.value,
}))
</script>

<template>
  <section
    ref="sectionRef"
    class="edition-intro"
    :class="{ 'is-visible': isVisible }"
    :style="sectionStyle"
    aria-labelledby="edition-title"
  >
    <v-container class="py-16">
      <div class="chapter-content">
        <!-- 版本标识组合：主 Logo 在左，细线居中，圆环图标在右 -->
        <div class="edition-brand">
          <img :src="logo" :alt="`Linux Snow ${edition} Edition`" class="edition-logo" />
          <span class="edition-divider" aria-hidden="true" />
          <img :src="icon" alt="" aria-hidden="true" class="edition-icon" />
        </div>

        <h1 id="edition-title" class="chapter-title">
          <span class="title-part title-part--accent">开箱</span>
          <span class="title-part title-highlight">
            <span class="title-highlight-text">即用</span>
          </span>
        </h1>

        <p class="chapter-description">
          {{ description }}
        </p>
      </div>
    </v-container>
  </section>
</template>

<style scoped>
/* 页面主体：占满可视区域并垂直居中内容 */
.edition-intro {
  position: relative;
  display: grid;
  min-height: calc(100svh - var(--v-layout-top, 64px));
  align-items: center;
  overflow: hidden;
  background: rgb(var(--v-theme-background));
}

/* 左侧背景柔光，颜色跟随当前版本强调色 */
.edition-intro::before {
  position: absolute;
  z-index: 0;
  inset: 0;
  background:
    radial-gradient(42% 55% at 12% 42%, rgba(var(--edition-accent-rgb), 0.28), transparent 70%),
    radial-gradient(30% 42% at 26% 72%, rgba(var(--edition-accent-rgb), 0.12), transparent 75%);
  animation: edition-glow 8s ease-in-out infinite alternate;
  content: '';
  pointer-events: none;
}

.edition-intro > :deep(.v-container) {
  position: relative;
  z-index: 1;
  /* 内容整体稍微上移，让品牌标识更靠近首屏上半区 */
  padding-bottom: clamp(6rem, 14vh, 10rem) !important;
}

/* 内容整体靠右排列 */
.chapter-content {
  max-width: 760px;
  margin-left: auto;
  text-align: right;
}

/* 版本标识组合：主 Logo 在左，中间细线，右侧圆环图标 */
.edition-brand {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 1.15rem;
  margin-bottom: 1.75rem;
  opacity: 0;
  transform: translateX(0.6em);
}

.is-visible .edition-brand {
  animation: title-fade-in 0.45s cubic-bezier(0.22, 1, 0.36, 1) 0.04s both;
}

.edition-logo {
  display: block;
  width: min(340px, 58vw);
  height: auto;
}

.edition-divider {
  width: 3px;
  height: clamp(56px, 6vw, 84px);
  border-radius: 999px;
  background: rgba(var(--v-theme-on-background), 0.26);
  flex-shrink: 0;
}

.edition-icon {
  display: block;
  width: clamp(56px, 6vw, 84px);
  height: auto;
  flex-shrink: 0;
}

.chapter-title {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  color: rgb(var(--v-theme-on-background));
  font-size: clamp(2.6rem, 7vw, 5.5rem);
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1.1;
  isolation: isolate;
  /* 整段标题默认透明，进入视口后从右侧轻微位移淡入 */
  opacity: 0;
  transform: translateX(0.6em);
}

.is-visible .chapter-title {
  animation: title-fade-in 0.45s cubic-bezier(0.22, 1, 0.36, 1) 0.04s both;
}

.title-part {
  display: inline-block;
}

/* “开箱”使用当前版本强调色 */
.title-part--accent {
  color: var(--edition-accent);
}

/* “即用”容器：色块和文字颜色共用同一宽度与动画节奏 */
.title-highlight {
  position: relative;
  display: inline-block;
  padding-inline: 0.06em;
  isolation: isolate;
}

/* 色块从左侧生长，包裹住“即用” */
.title-highlight::before {
  position: absolute;
  z-index: 0;
  inset: 0;
  background: var(--edition-accent);
  transform: scaleX(0);
  transform-origin: left center;
  content: '';
}

.is-visible .title-highlight::before {
  animation: block-wipe 0.38s cubic-bezier(0.65, 0, 0.35, 1) 0.55s both;
}

/* 单层文字：用背景渐变裁切到文字上，白色区域随色块同步从左向右展开 */
.title-highlight-text {
  position: relative;
  z-index: 1;
  color: transparent;
  background-image: linear-gradient(
    90deg,
    rgb(var(--v-theme-surface)) 50%,
    rgb(var(--v-theme-on-background)) 50%
  );
  background-position: 100% 0;
  background-size: 200% 100%;
  background-clip: text;
  -webkit-background-clip: text;
}

.is-visible .title-highlight-text {
  animation: text-invert 0.38s cubic-bezier(0.65, 0, 0.35, 1) 0.55s both;
}

.chapter-description {
  max-width: 620px;
  margin-top: 1.5rem;
  margin-left: auto;
  color: rgba(var(--v-theme-on-background), 0.72);
  font-size: clamp(1rem, 1.5vw, 1.125rem);
  line-height: 1.8;
  opacity: 0;
  transform: translateY(0.75rem);
}

.is-visible .chapter-description {
  animation: description-enter 0.35s ease-out 0.97s both;
}

/* 左侧柔光缓慢呼吸，幅度保持克制 */
@keyframes edition-glow {
  from {
    opacity: 0.75;
    transform: translate3d(0, 0, 0) scale(1);
  }

  to {
    opacity: 1;
    transform: translate3d(0.8rem, -0.5rem, 0) scale(1.04);
  }
}

/* 整段标题从右侧短距离淡入，短暂停顿后执行色块与反色动画 */
@keyframes title-fade-in {
  from {
    opacity: 0;
    transform: translateX(0.6em);
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* 色块从左向右展开 */
@keyframes block-wipe {
  from {
    transform: scaleX(0);
  }

  to {
    transform: scaleX(1);
  }
}

/* 文字反色区域与色块同步展开 */
@keyframes text-invert {
  from {
    background-position: 100% 0;
  }

  to {
    background-position: 0 0;
  }
}

@keyframes description-enter {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 移动端收紧标识组合的尺寸和间距 */
@media (max-width: 700px) {
  .edition-brand {
    gap: 0.65rem;
    margin-bottom: 1.25rem;
  }

  .edition-logo {
    width: min(220px, 48vw);
  }

  .edition-divider {
    width: 2px;
    height: 48px;
  }

  .edition-icon {
    width: 52px;
  }
}

/* 用户偏好减少动态效果时直接显示最终状态 */
@media (prefers-reduced-motion: reduce) {
  .edition-intro::before {
    opacity: 1;
    transform: none;
    animation: none;
  }

  .edition-brand,
  .chapter-title {
    opacity: 1;
    transform: none;
    animation: none !important;
  }

  .title-highlight::before {
    transform: scaleX(1);
    animation: none !important;
  }

  .title-highlight-text {
    background-position: 0 0;
    animation: none !important;
  }

  .chapter-description {
    opacity: 1;
    transform: none;
    animation: none !important;
  }
}
</style>
