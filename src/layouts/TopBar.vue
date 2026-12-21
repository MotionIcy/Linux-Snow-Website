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

      <nav class="nav-links d-none d-md-flex ga-1">
        <v-btn v-for="item in tabs" :key="item.to" variant="text" :to="item.to">
          {{ t(item.title) }}
        </v-btn>
      </nav>

      <div class="nav-actions d-flex ga-1 justify-end">
        <template v-if="mdAndUp">
          <v-btn v-for="item in utilityLinks" :key="item.to" variant="text" :to="item.to">
            {{ t(item.title) }}
          </v-btn>
          <v-btn variant="flat" color="primary" :to="downloadLink.to">
            {{ t(downloadLink.title) }}
          </v-btn>
        </template>
        <v-btn
          v-if="!mdAndUp"
          icon="mdi-menu"
          variant="text"
          :aria-label="t('nav.openMenu')"
          @click="drawer = true"
        />
        <v-menu location="bottom end" min-width="160">
          <template #activator="{ props }">
            <v-btn
              v-bind="props"
              icon="mdi-translate"
              variant="text"
              :aria-label="t('language.select')"
            />
          </template>
          <v-list density="compact">
            <v-list-item
              v-for="language in languages"
              :key="language.value"
              :active="isLocaleSelected(language.value)"
              @click="setLocale(language.value)"
            >
              <v-list-item-title>{{ language.title }}</v-list-item-title>
              <template #append>
                <v-icon v-if="isLocaleSelected(language.value)" icon="mdi-check" size="small" />
              </template>
            </v-list-item>
          </v-list>
        </v-menu>
      </div>
    </div>
  </v-app-bar>

  <v-navigation-drawer v-model="drawer" temporary location="right" width="280">
    <v-list nav>
      <template v-for="(item, index) in menuLinks" :key="item.to">
        <v-divider v-if="index === tabs.length" class="my-2" />
        <v-list-item :to="item.to" :title="t(item.title)" @click="drawer = false" />
      </template>
    </v-list>
  </v-navigation-drawer>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useDisplay } from 'vuetify'
import { locale, setLocale, t, type Locale, type TranslationKey } from '@/i18n'

const router = useRouter()
const { mdAndUp } = useDisplay()
const drawer = ref(false)

const tabs: { title: TranslationKey; to: string }[] = [
  { title: 'nav.home', to: '/' },
  { title: 'nav.arctic', to: '/arctic' },
  { title: 'nav.antarctic', to: '/antarctic' },
  { title: 'nav.plasma', to: '/plasma' },
]
const utilityLinks: { title: TranslationKey; to: string }[] = [
  { title: 'nav.about', to: '/about' },
  { title: 'nav.links', to: '/links' },
]
const downloadLink: { title: TranslationKey; to: string } = {
  title: 'nav.download',
  to: '/download',
}
const menuLinks = [...tabs, ...utilityLinks, downloadLink]
const languages: { value: Locale; title: string }[] = [
  { value: 'zh', title: '简体中文' },
  { value: 'en', title: 'English' },
]
const isLocaleSelected = (value: Locale) => locale.value === value
</script>

<style scoped>
.app-bar-glass {
  background-color: rgba(var(--v-theme-surface), 0.78) !important;
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
}

.nav-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  width: 100%;
}

.nav-links {
  min-width: 0;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
}

.nav-actions {
  align-items: center;
  justify-self: end;
}

.nav-links :deep(.v-btn),
.nav-actions :deep(.v-btn:not(.v-btn--icon)) {
  height: 40px;
  min-height: 40px;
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
    grid-template-columns: minmax(0, 1fr) auto;
  }
}
</style>
