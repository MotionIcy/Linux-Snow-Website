import { createRouter, createWebHistory } from 'vue-router'

// 路由表：页面组件使用动态 import 按需加载
const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
  },
  {
    path: '/arctic',
    name: 'arctic',
    component: () => import('@/views/ArcticView.vue'),
  },
  {
    path: '/antarctic',
    name: 'antarctic',
    component: () => import('@/views/AntarcticView.vue'),
  },
  {
    path: '/plasma',
    name: 'plasma',
    component: () => import('@/views/PlasmaView.vue'),
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/AboutView.vue'),
  },
  {
    path: '/download',
    name: 'download',
    component: () => import('@/views/DownloadView.vue'),
  },
  {
    // 未匹配任何路径时显示 404 页面
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
  },
]

const router = createRouter({
  // 使用 HTML5 History 模式，基础路径读取 Vite 的 BASE_URL
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior: (to) => {
    // 带锚点的路由滚动到对应元素，否则回到页面顶部
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }

    return { top: 0, left: 0 }
  },
  routes,
})

export default router
