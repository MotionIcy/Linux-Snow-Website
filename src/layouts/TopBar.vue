<template>
  <v-app-bar :elevation="0" class="app-bar-glass px-2 px-sm-4">
    <div class="nav-grid">
      <div>
        <v-btn
          variant="text"
          class="logo-button px-2"
          :ripple="false"
          @click="router.push('/')"
        >
          <img src="@/assets/logo.svg" alt="Linux Snow" class="logo-img" />
        </v-btn>
      </div>

      <nav class="d-none d-md-flex ga-1">
        <v-btn v-for="item in tabs" :key="item.to" variant="text" :to="item.to">
          {{ item.title }}
        </v-btn>
      </nav>

      <div class="d-flex ga-1 justify-end">
        <template v-if="mdAndUp">
          <v-btn v-for="item in utilityLinks" :key="item.to" variant="text" :to="item.to">
            {{ item.title }}
          </v-btn>
          <v-btn variant="flat" color="primary" :to="downloadLink.to">
            {{ downloadLink.title }}
          </v-btn>
        </template>
        <v-btn
          v-else
          icon="mdi-menu"
          variant="text"
          aria-label="Open navigation menu"
          @click="drawer = true"
        />
      </div>
    </div>
  </v-app-bar>

  <v-navigation-drawer v-model="drawer" temporary location="right" width="280">
    <v-list nav>
      <template v-for="(item, index) in menuLinks" :key="item.to">
        <v-divider v-if="index === tabs.length" class="my-2" />
        <v-list-item :to="item.to" :title="item.title" @click="drawer = false" />
      </template>
    </v-list>
  </v-navigation-drawer>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useDisplay } from 'vuetify'

const router = useRouter()
const { mdAndUp } = useDisplay()
const drawer = ref(false)

const tabs = [
  { title: 'Home', to: '/' },
  { title: 'Arctic', to: '/arctic' },
  { title: 'Antarctic', to: '/antarctic' },
  { title: 'Plasma', to: '/plasma' },
]
const utilityLinks = [
  { title: 'About', to: '/about' },
  { title: 'Links', to: '/links' },
]
const downloadLink = { title: 'Download', to: '/download' }
const menuLinks = [...tabs, ...utilityLinks, downloadLink]
</script>

<style scoped>
.app-bar-glass {
  background-color: rgba(var(--v-theme-surface), 0.78) !important;
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
}

.nav-grid {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  width: 100%;
}

.logo-img {
  height: 32px;
  width: auto;
  display: block;
  flex-shrink: 0;
}

.logo-button:hover :deep(.v-btn__overlay) {
  opacity: 0;
}

@media (max-width: 959.98px) {
  .nav-grid {
    grid-template-columns: 1fr auto;
  }
}
</style>
