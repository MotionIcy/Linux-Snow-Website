<script setup lang="ts">
// 仅 404 页面使用的像素风字体
import '@fontsource/press-start-2p/400.css'
</script>

<template>
  <!-- 全屏居中的 404 页面 -->
  <section class="not-found-page" aria-labelledby="not-found-title">
    <div class="error-content">
      <v-icon
        icon="mdi-snowflake"
        color="primary"
        size="36"
        class="error-icon"
        aria-hidden="true"
      />
      <h1 id="not-found-title" class="error-title">404 NOT FOUND</h1>
      <p class="error-message">找不到页面</p>
      <v-btn :to="{ name: 'home' }" color="primary" prepend-icon="mdi-home" variant="flat">
        返回首页
      </v-btn>
    </div>
  </section>
</template>

<style scoped>
/* 向上覆盖 App Bar 并垂直居中错误内容 */
.not-found-page {
  display: grid;
  min-height: 100vh;
  min-height: 100svh;
  margin-top: calc(-1 * var(--v-layout-top, 64px));
  padding: calc(var(--v-layout-top, 64px) + 2rem) 1.25rem 2rem;
  place-items: center;
  background: rgb(var(--v-theme-background));
}

.error-content {
  max-width: 100%;
  text-align: center;
  animation: appear 450ms ease-out both;
}

.error-icon {
  margin-bottom: 1.5rem;
  opacity: 0.8;
  animation: snow-spin 12s linear infinite;
}

.error-title {
  color: rgb(var(--v-theme-primary));
  font-family: 'Press Start 2P', monospace;
  font-size: clamp(0.65rem, 3.6vw, 1.25rem);
  font-weight: 400;
  line-height: 1.8;
}

.error-message {
  margin: 1rem 0 1.5rem;
  color: rgba(var(--v-theme-on-background), var(--v-medium-emphasis-opacity));
  line-height: 1.7;
}

/* 错误内容淡入 */
@keyframes appear {
  from {
    opacity: 0;
    transform: translateY(0.5rem);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .error-content,
  .error-icon {
    animation: none;
  }
}

/* 雪花图标缓慢旋转 */
@keyframes snow-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
