import { createApp } from 'vue'
// 全局样式：先加载 Vuetify，再加载项目自定义字体与基础样式
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import 'unfonts.css'
import './styles.css'
// 应用入口、路由与 Vuetify 实例
import App from './App.vue'
import router from './router'
import vuetify from './plugins/vuetify'

// 创建应用并挂载到 index.html 中的 #app 节点
createApp(App).use(vuetify).use(router).mount('#app')
