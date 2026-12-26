import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import fonts from 'unplugin-fonts/vite'

export default defineConfig({
  plugins: [
    // 支持 .vue 单文件组件
    vue(),
    // 开发环境下启用 Vue DevTools
    vueDevTools(),
    // 自动加载 Fontsource 中的 Roboto 字体（仅打包实际使用的字重）
    fonts({
      fontsource: {
        families: [
          {
            name: 'Roboto',
            weights: [300, 400, 500, 700],
            styles: ['normal'],
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      // 使用 @ 指向 src 目录，简化跨目录导入
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
