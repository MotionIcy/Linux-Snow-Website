<script setup lang="ts">
import mainBackground from '@/assets/img/Main.jpg'
import favicon from '@/assets/favicon.svg'
</script>

<template>
  <section class="home-hero" aria-labelledby="home-title">
    <div
      class="hero-backdrop"
      :style="{ backgroundImage: `url('${mainBackground}')` }"
      aria-hidden="true"
    />
    <div class="home-content d-flex flex-column align-center justify-center">
      <img :src="favicon" alt="" class="home-image" />
      <h1 id="home-title" class="home-title text-center">Linux Snow</h1>
    </div>
  </section>
</template>

<style scoped>
.home-hero {
  position: relative;
  isolation: isolate;
  display: grid;
  min-height: calc(100vh - var(--v-layout-top, 64px));
  min-height: calc(100svh - var(--v-layout-top, 64px));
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

.home-image {
  display: block;
  width: clamp(8rem, 32vw, 18rem);
  max-width: 80vw;
  height: auto;
  animation: mark-enter 850ms cubic-bezier(0.2, 0.7, 0.2, 1) 150ms both;
}

.home-title {
  margin-top: 1rem;
  font-size: clamp(1.75rem, 5vw, 3rem);
  line-height: 1.2;
  animation: title-enter 700ms ease-out 350ms both;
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
  .home-title {
    animation: none;
  }
}
</style>
