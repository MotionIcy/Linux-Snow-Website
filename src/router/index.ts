import { createRouter, createWebHistory } from 'vue-router'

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
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior: (to) => {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }

    return { top: 0, left: 0 }
  },
  routes,
})

export default router
