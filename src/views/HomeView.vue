<script setup lang="ts">
import mainBackground from '@/assets/img/Main.jpg'
import favicon from '@/assets/favicon.svg'
import { t, type TranslationKey } from '@/i18n'

const destinations: {
  title: TranslationKey
  subtitle: TranslationKey
  description: TranslationKey
  icon: string
  to: string
}[] = [
  {
    title: 'destination.arctic.title',
    subtitle: 'destination.arctic.subtitle',
    description: 'destination.arctic.description',
    icon: 'mdi-snowflake',
    to: '/arctic',
  },
  {
    title: 'destination.antarctic.title',
    subtitle: 'destination.antarctic.subtitle',
    description: 'destination.antarctic.description',
    icon: 'mdi-snowflake-variant',
    to: '/antarctic',
  },
  {
    title: 'destination.plasma.title',
    subtitle: 'destination.plasma.subtitle',
    description: 'destination.plasma.description',
    icon: 'mdi-desktop-classic',
    to: '/plasma',
  },
]
</script>

<template>
  <section class="home-hero" aria-labelledby="home-title">
    <div
      class="hero-backdrop"
      :style="{ backgroundImage: `url('${mainBackground}')` }"
      aria-hidden="true"
    />
    <div class="home-content d-flex flex-column align-center justify-center">
      <div class="logo-halo" aria-hidden="true">
        <img :src="favicon" alt="" class="home-image" />
      </div>
      <h1 id="home-title" class="home-title text-center">{{ t('home.title') }}</h1>
      <p class="home-subtitle text-center">{{ t('home.subtitle') }}</p>
    </div>
  </section>

  <v-container class="py-12 py-md-16" role="region" aria-labelledby="destinations-title">
    <v-row class="mb-6" justify="center">
      <v-col cols="12" class="text-center">
        <v-card-title id="destinations-title" class="text-h4 justify-center">
          {{ t('home.explore.heading') }}
        </v-card-title>
        <v-card-subtitle class="text-body-1">{{ t('home.explore.subtitle') }}</v-card-subtitle>
      </v-col>
    </v-row>
    <v-row>
      <v-col v-for="destination in destinations" :key="destination.to" cols="12" sm="6" md="4">
        <v-card class="h-100" rounded="lg" variant="tonal">
          <v-card-item>
            <template #prepend>
              <v-avatar color="primary" variant="tonal">
                <v-icon :icon="destination.icon" />
              </v-avatar>
            </template>
            <v-card-title>{{ t(destination.title) }}</v-card-title>
            <v-card-subtitle>{{ t(destination.subtitle) }}</v-card-subtitle>
          </v-card-item>
          <v-card-text>{{ t(destination.description) }}</v-card-text>
          <v-card-actions>
            <v-btn
              :to="destination.to"
              append-icon="mdi-arrow-right"
              color="primary"
              variant="text"
            >
              {{ t('destination.action') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.home-hero {
  position: relative;
  isolation: isolate;
  display: grid;
  margin-top: calc(-1 * var(--v-layout-top, 64px));
  min-height: 100vh;
  min-height: 100svh;
  padding-block: var(--v-layout-top, 64px);
  overflow: hidden;
  place-items: center;
  background: #e9edf8;
}

.hero-backdrop {
  position: absolute;
  z-index: 0;
  inset: 0;
  background-position: center;
  background-size: cover;
  animation: backdrop-enter 1.6s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}

.home-content {
  position: relative;
  z-index: 1;
  padding: 2rem 1rem;
  text-shadow: 0 1px 18px rgb(255 255 255 / 55%);
}

.logo-halo {
  display: grid;
  width: clamp(6rem, 17vw, 9rem);
  aspect-ratio: 1;
  place-items: center;
}

.home-image {
  display: block;
  width: clamp(4.5rem, 12vw, 6.5rem);
  max-width: 80%;
  height: auto;
  filter: drop-shadow(0 0 8px rgb(149 179 231 / 65%));
  animation: mark-enter 850ms cubic-bezier(0.2, 0.7, 0.2, 1) 150ms both;
}

.home-title {
  margin-top: 0.5rem;
  font-size: clamp(2.5rem, 7vw, 4.5rem);
  font-weight: 600;
  line-height: 1.2;
  animation: title-enter 700ms ease-out 350ms both;
}

.home-subtitle {
  margin: 0.65rem 0 0;
  color: rgb(24 42 73 / 85%);
  font-size: clamp(1rem, 2.4vw, 1.25rem);
  line-height: 1.5;
  animation: title-enter 700ms ease-out 500ms both;
}

@keyframes backdrop-enter {
  from {
    opacity: 0.65;
    transform: scale(1.06);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes mark-enter {
  from {
    opacity: 0;
    transform: translateY(1rem) rotate(-12deg) scale(0.88);
  }

  to {
    opacity: 1;
    transform: translateY(0) rotate(0) scale(1);
  }
}

@keyframes title-enter {
  from {
    opacity: 0;
    transform: translateY(0.75rem);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-backdrop,
  .home-image,
  .home-title,
  .home-subtitle {
    animation: none;
  }
}
</style>
