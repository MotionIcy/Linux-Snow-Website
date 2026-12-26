<template>
  <!-- 顶部应用栏：透明模糊背景，底部分隔线 -->
  <v-app-bar :elevation="0" border="b" class="app-bar-glass px-2 px-sm-4">
    <v-container fluid class="nav-grid pa-0">
      <!-- 左侧 Logo，点击返回首页 -->
      <div class="d-flex align-center">
        <v-btn variant="text" class="logo-button px-2" :ripple="false" :to="{ name: 'home' }">
          <img src="@/assets/logo.svg" alt="Linux Snow" class="logo-img" />
        </v-btn>
      </div>

      <!-- 桌面端居中主导航 -->
      <nav class="nav-links d-none d-md-flex ga-1" :aria-label="'主导航'">
        <v-btn v-for="item in tabs" :key="item.title" variant="text" :to="item.to">
          {{ item.title }}
        </v-btn>
      </nav>

      <!-- 右侧操作区：桌面端显示完整按钮，移动端只显示菜单与语言按钮 -->
      <div class="nav-actions d-flex ga-1 justify-end">
        <template v-if="mdAndUp">
          <v-btn variant="text" :to="{ name: 'about' }"> 关于 </v-btn>
          <v-menu location="bottom end" min-width="180">
            <template #activator="{ props }">
              <v-btn v-bind="props" variant="text" append-icon="mdi-chevron-down"> 链接 </v-btn>
            </template>
            <v-list density="compact">
              <v-list-item
                v-for="link in externalLinks"
                :key="link.href"
                :href="link.href"
                target="_blank"
                rel="noopener noreferrer"
                :prepend-icon="link.icon"
                :title="link.title"
              />
            </v-list>
          </v-menu>
          <v-btn variant="flat" color="primary" :to="{ name: 'download' }"> 下载 </v-btn>
        </template>

        <!-- 移动端抽屉菜单开关 -->
        <v-btn
          v-if="!mdAndUp"
          icon="mdi-menu"
          variant="text"
          :aria-label="'打开菜单'"
          @click="drawer = true"
        />

        <!-- 语言切换 UI：仅作展示，当前语言固定为中文 -->
        <v-menu location="bottom end" min-width="160">
          <template #activator="{ props }">
            <v-btn v-bind="props" icon="mdi-translate" variant="text" :aria-label="'选择语言'" />
          </template>
          <v-list density="compact" nav>
            <v-list-item
              v-for="language in languages"
              :key="language.value"
              :active="language.value === currentLocale"
            >
              <v-list-item-title>{{ language.title }}</v-list-item-title>
              <template #append>
                <v-icon v-if="language.value === currentLocale" icon="mdi-check" size="small" />
              </template>
            </v-list-item>
          </v-list>
        </v-menu>
      </div>
    </v-container>
  </v-app-bar>

  <!-- 移动端右侧临时抽屉 -->
  <v-navigation-drawer v-model="drawer" temporary location="right" width="280">
    <v-list nav>
      <!-- 主要导航项，之后的分隔线区分「关于」「下载」 -->
      <template v-for="(item, index) in menuLinks" :key="item.title">
        <v-divider v-if="index === tabs.length" class="my-2" />
        <v-list-item :to="item.to" :title="item.title" @click="drawer = false" />
      </template>
      <v-divider class="my-2" />
      <!-- 外部链接列表 -->
      <v-list-subheader>链接</v-list-subheader>
      <v-list-item
        v-for="link in externalLinks"
        :key="link.href"
        :href="link.href"
        target="_blank"
        rel="noopener noreferrer"
        :prepend-icon="link.icon"
        :title="link.title"
        @click="drawer = false"
      />
    </v-list>
  </v-navigation-drawer>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useDisplay } from 'vuetify'
import { externalLinks, languages, menuLinks, tabs } from '@/config/navigation'

// mdAndUp 用于判断是否达到桌面端断点（960px 及以上）
const { mdAndUp } = useDisplay()
// 控制移动端导航抽屉的显示状态
const drawer = ref(false)
// 中文硬编码，语言菜单中仅高亮当前语言
const currentLocale = 'zh'
</script>

<style scoped>
/* 半透明毛玻璃效果，配合入场动画 */
.app-bar-glass {
  background-color: rgba(var(--v-theme-surface), 0.78) !important;
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  animation: bar-enter 700ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
}

/* 三栏网格布局：Logo / 主导航 / 操作区 */
.nav-grid {
  display: grid;
  width: 100%;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
}

.nav-links {
  min-width: 0;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
}

.nav-actions {
  align-items: center;
  justify-content: flex-end;
  justify-self: end;
  flex-shrink: 0;
}

/* 去掉 Logo 按钮的悬浮背景与阴影，避免视觉干扰 */
.logo-button {
  box-shadow: none !important;
}

.logo-button :deep(.v-btn__overlay),
.logo-button :deep(.v-btn__underlay) {
  opacity: 0;
}

.logo-button:hover :deep(.v-btn__overlay) {
  opacity: 0;
}

.logo-img {
  display: block;
  height: 32px;
  width: auto;
  flex-shrink: 0;
}

/* 顶部栏从上方滑入的入场动画 */
@keyframes bar-enter {
  from {
    opacity: 0;
    transform: translateY(-100%);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 移动端隐藏中间导航后，网格调整为两栏 */
@media (max-width: 959.98px) {
  .nav-grid {
    grid-template-columns: minmax(0, 1fr) auto;
  }
}

/* 用户偏好减少动态效果时关闭入场动画 */
@media (prefers-reduced-motion: reduce) {
  .app-bar-glass {
    animation: none;
  }
}
</style>
