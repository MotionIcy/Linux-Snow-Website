<script setup lang="ts">
import mainBackground from '@/assets/img/Main.jpg'
import favicon from '@/assets/favicon.svg'
import { t, type TranslationKey } from '@/i18n'

interface Feature {
  title: TranslationKey
  description: TranslationKey
}

interface Destination {
  title: TranslationKey
  subtitle: TranslationKey
  description: TranslationKey
  to: string
}

const features: Feature[] = [
  {
    title: 'home.feature.base.title',
    description: 'home.feature.base.description',
  },
  {
    title: 'home.feature.ready.title',
    description: 'home.feature.ready.description',
  },
  {
    title: 'home.feature.flatpak.title',
    description: 'home.feature.flatpak.description',
  },
]

const destinations: Destination[] = [
  {
    title: 'destination.arctic.title',
    subtitle: 'destination.arctic.subtitle',
    description: 'destination.arctic.description',
    to: '/arctic',
  },
  {
    title: 'destination.antarctic.title',
    subtitle: 'destination.antarctic.subtitle',
    description: 'destination.antarctic.description',
    to: '/antarctic',
  },
  {
    title: 'destination.plasma.title',
    subtitle: 'destination.plasma.subtitle',
    description: 'destination.plasma.description',
    to: '/plasma',
  },
]
</script>

<template>
  <main>
    <section
      class="hero d-flex align-center"
      aria-labelledby="home-title"
      :style="{ '--hero-image': `url('${mainBackground}')` }"
    >
      <v-container class="hero-container">
        <v-row align="center" class="py-16">
          <v-col cols="12" md="7" class="hero-copy">
            <h1 id="home-title" class="hero-title">{{ t('home.title') }}</h1>
            <p class="hero-subtitle mt-4">{{ t('home.subtitle') }}</p>
            <div class="d-flex flex-wrap ga-3 mt-6">
              <v-btn variant="text" :to="{ name: 'about' }">
                {{ t('home.discover') }}
              </v-btn>
              <v-btn variant="flat" color="primary" :to="{ name: 'download' }">
                {{ t('nav.download') }}
              </v-btn>
            </div>
          </v-col>

          <v-col cols="12" md="5" class="hero-visual d-flex justify-center" aria-hidden="true">
            <img :src="favicon" alt="" class="hero-logo" />
          </v-col>
        </v-row>
      </v-container>
    </section>

    <section id="about" class="about-section py-16" aria-labelledby="about-title">
      <v-container>
        <header class="section-heading mb-10">
          <h2 id="about-title" class="section-title">{{ t('home.about.title') }}</h2>
          <p class="section-description mt-3">{{ t('home.about.description') }}</p>
        </header>

        <v-row>
          <v-col
            v-for="(feature, index) in features"
            :key="feature.title"
            cols="12"
            md="4"
            :style="{ '--card-delay': `${80 + index * 80}ms` }"
          >
            <v-card
              class="feature-card h-100"
              variant="outlined"
              rounded="lg"
              :elevation="0"
            >
              <v-card-item>
                <v-card-title>{{ t(feature.title) }}</v-card-title>
              </v-card-item>
              <v-card-text>{{ t(feature.description) }}</v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <section class="editions-section py-16" aria-labelledby="explore-title">
      <v-container>
        <header class="section-heading mb-8">
          <h2 id="explore-title" class="section-title">{{ t('home.explore.heading') }}</h2>
          <p class="section-description mt-3">{{ t('home.explore.subtitle') }}</p>
        </header>

        <v-row>
          <v-col
            v-for="(destination, index) in destinations"
            :key="destination.to"
            cols="12"
            md="4"
            :style="{ '--card-delay': `${80 + index * 80}ms` }"
          >
            <v-card
              :to="destination.to"
              class="edition-card h-100"
              variant="outlined"
              rounded="lg"
              :elevation="0"
            >
              <v-card-item>
                <v-card-subtitle class="edition-subtitle px-0">
                  {{ t(destination.subtitle) }}
                </v-card-subtitle>
                <v-card-title>{{ t(destination.title) }}</v-card-title>
              </v-card-item>
              <v-card-text>{{ t(destination.description) }}</v-card-text>
              <v-card-actions class="px-4 pb-4">
                <v-btn
                  variant="text"
                  color="primary"
                  :to="destination.to"
                  append-icon="mdi-arrow-right"
                >
                  {{ t('destination.action') }}
                </v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>
  </main>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: min(760px, 100svh);
  margin-top: calc(-1 * var(--v-layout-top, 64px));
  overflow: hidden;
  isolation: isolate;
}

.hero::before {
  position: absolute;
  z-index: -1;
  inset: 0;
  background-image:
    linear-gradient(
      90deg,
      rgb(247 249 253 / 94%) 0%,
      rgb(247 249 253 / 80%) 43%,
      rgb(247 249 253 / 16%) 100%
    ),
    var(--hero-image);
  background-position: center;
  background-size: cover;
  animation: backdrop-enter 1.4s cubic-bezier(0.2, 0.7, 0.2, 1) both;
  content: '';
}

.hero-container {
  padding-top: var(--v-layout-top, 64px);
}

.hero-copy {
  position: relative;
  z-index: 1;
}

.hero-title {
  max-width: 580px;
  color: #23324d;
  font-size: clamp(2.8rem, 5.2vw, 4.5rem);
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1.15;
  animation: text-enter 700ms ease-out 120ms both;
}

.hero-subtitle {
  max-width: 580px;
  color: #4c5a70;
  font-size: clamp(1rem, 1.6vw, 1.2rem);
  line-height: 1.8;
  animation: text-enter 700ms ease-out 260ms both;
}

.hero-visual {
  min-height: 360px;
  animation: logo-float 6s ease-in-out 1s infinite;
}

.hero-logo {
  display: block;
  width: clamp(120px, 16vw, 190px);
  height: auto;
  animation: logo-enter 850ms cubic-bezier(0.2, 0.7, 0.2, 1) 120ms both;
}

.about-section {
  background: #f5f7fa;
  scroll-margin-top: calc(var(--v-layout-top, 64px) + 1rem);
}

.editions-section {
  background: #fff;
}

.section-heading {
  max-width: 720px;
}

.section-title {
  color: #27364f;
  font-size: clamp(1.7rem, 3.5vw, 2.2rem);
  font-weight: 600;
  letter-spacing: -0.025em;
}

.section-description {
  color: #5e6b80;
  line-height: 1.8;
}

.feature-card,
.edition-card {
  border-color: #e7ebf2;
  transition:
    transform 180ms ease,
    box-shadow 180ms ease;
}

.feature-card {
  animation: card-reveal 650ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
  animation-delay: var(--card-delay, 80ms);
}

.edition-card {
  animation: card-reveal 650ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
  animation-delay: var(--card-delay, 80ms);
}

.feature-card:hover,
.edition-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 24px rgb(43 67 106 / 9%) !important;
}

.edition-subtitle {
  color: #5779b2;
  font-weight: 600;
  letter-spacing: 0.02em;
}

@media (max-width: 959px) {
  .hero::before {
    background-image:
      linear-gradient(90deg, rgb(247 249 253 / 91%), rgb(247 249 253 / 75%)), var(--hero-image);
  }

  .hero-visual {
    position: absolute;
    right: -56px;
    bottom: -36px;
    width: 230px;
    min-height: 230px;
    opacity: 0.28;
    pointer-events: none;
  }

  .hero-logo {
    width: 115px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero::before,
  .hero-visual,
  .hero-logo,
  .hero-title,
  .hero-subtitle,
  .feature-card,
  .edition-card {
    animation: none;
  }

  .feature-card,
  .edition-card {
    transition: none;
  }

  @keyframes card-reveal {
    from {
      opacity: 0;
      transform: translateY(24px) scale(0.98);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
}

@keyframes backdrop-enter {
  from {
    opacity: 0.7;
    transform: scale(1.035);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes logo-enter {
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.94);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes logo-float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-7px);
  }
}

@keyframes text-enter {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
