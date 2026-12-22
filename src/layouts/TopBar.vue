<template>
  <v-app-bar :elevation="0" class="app-bar-glass px-2 px-sm-4">
    <v-container fluid class="d-flex align-center pa-0">
      <div class="d-flex align-center">
        <v-btn
          variant="text"
          :elevation="0"
          class="logo-button px-2"
          :ripple="false"
          :to="{ name: 'home' }"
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
          <v-btn variant="text" :to="{ name: 'about' }">
            {{ t('nav.about') }}
          </v-btn>
          <v-menu location="bottom end" min-width="180">
            <template #activator="{ props }">
              <v-btn v-bind="props" variant="text" append-icon="mdi-chevron-down">
                {{ t('nav.links') }}
              </v-btn>
            </template>
            <v-list density="compact">
              <v-list-item
                v-for="link in externalLinks"
                :key="link.href"
                :href="link.href"
                target="_blank"
                rel="noopener noreferrer"
                :prepend-icon="link.icon"
                :title="t(link.title)"
              />
            </v-list>
          </v-menu>
          <v-btn variant="flat" color="primary" :to="{ name: 'download' }">
            {{ t('nav.download') }}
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
    </v-container>
  </v-app-bar>

  <v-navigation-drawer v-model="drawer" temporary location="right" width="280">
    <v-list nav>
      <template v-for="(item, index) in menuLinks" :key="item.to">
        <v-divider v-if="index === tabs.length" class="my-2" />
        <v-list-item :to="item.to" :title="t(item.title)" @click="drawer = false" />
      </template>
      <template v-if="!mdAndUp">
        <v-divider class="my-2" />
        <v-list-subheader>{{ t('nav.links') }}</v-list-subheader>
        <v-list-item
          v-for="link in externalLinks"
          :key="link.href"
          :href="link.href"
          target="_blank"
          rel="noopener noreferrer"
          :prepend-icon="link.icon"
          :title="t(link.title)"
          @click="drawer = false"
        />
      </template>
    </v-list>
  </v-navigation-drawer>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useDisplay } from 'vuetify'
import { locale, setLocale, t, type Locale, type TranslationKey } from '@/i18n'

const { mdAndUp } = useDisplay()
const drawer = ref(false)

const tabs: { title: TranslationKey; to: string }[] = [
  { title: 'nav.home', to: '/' },
  { title: 'nav.arctic', to: '/arctic' },
  { title: 'nav.antarctic', to: '/antarctic' },
  { title: 'nav.plasma', to: '/plasma' },
]
const menuLinks: { title: TranslationKey; to: string }[] = [
  ...tabs,
  { title: 'nav.about', to: '/about' },
  { title: 'nav.download', to: '/download' },
]
const externalLinks: { title: TranslationKey; href: string; icon: string }[] = [
  {
    title: 'nav.links.repository',
    href: 'https://github.com/MotionIcy/Linux-Snow-Website',
    icon: 'mdi-github',
  },
  {
    title: 'nav.links.issues',
    href: 'https://github.com/MotionIcy/Linux-Snow-Website/issues',
    icon: 'mdi-bug-outline',
  },
]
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
  animation: bar-enter 700ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
}

.nav-links {
  flex: 1 1 auto;
  min-width: 0;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
}

.nav-actions {
  align-items: center;
  justify-self: end;
  flex-shrink: 0;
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

.logo-button:hover .logo-img {
  animation: logo-hover 640ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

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

.nav-links :deep(.v-btn),
.nav-actions :deep(.v-btn:not(.v-btn--icon)) {
  transition:
    transform 180ms ease,
    opacity 180ms ease;
}

.nav-links :deep(.v-btn:hover),
.nav-actions :deep(.v-btn:not(.v-btn--icon):hover) {
  transform: translateY(-2px);
}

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

@keyframes logo-hover {
  0% {
    transform: rotate(0deg) scale(1);
  }
  35% {
    transform: rotate(-4deg) scale(1.04);
  }
  70% {
    transform: rotate(3deg) scale(1.04);
  }
  100% {
    transform: rotate(0deg) scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .app-bar-glass,
  .logo-button:hover .logo-img {
    animation: none;
  }

  .nav-links :deep(.v-btn),
  .nav-actions :deep(.v-btn:not(.v-btn--icon)) {
    transition: none;
  }

  .nav-links :deep(.v-btn:hover),
  .nav-actions :deep(.v-btn:not(.v-btn--icon):hover) {
    transform: none;
  }
}
</style>
