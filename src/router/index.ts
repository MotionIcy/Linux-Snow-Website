import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import ArcticView from '@/views/ArcticView.vue'
import AntarcticView from '@/views/AntarcticView.vue'
import PlasmaView from '@/views/PlasmaView.vue'
import NotFoundView from '@/views/NotFoundView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior: () => ({ top: 0, left: 0 }),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/arctic', name: 'arctic', component: ArcticView },
    { path: '/antarctic', name: 'antarctic', component: AntarcticView },
    { path: '/plasma', name: 'plasma', component: PlasmaView },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
  ],
})

export default router
