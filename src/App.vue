<template>
  <!-- v-app 提供 Vuetify 的布局上下文与主题变量 -->
  <v-app>
    <!-- 顶部导航在所有页面中共享 -->
    <TopBar />
    <!-- v-main 根据顶部栏高度自动计算内容区域偏移 -->
    <v-main>
      <!-- 通过 router-view 渲染当前路由页面，并保留淡入淡出过渡 -->
      <router-view v-slot="{ Component }">
        <v-fade-transition hide-on-leave>
          <component :is="Component" />
        </v-fade-transition>
      </router-view>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import TopBar from './layouts/TopBar.vue'
</script>
