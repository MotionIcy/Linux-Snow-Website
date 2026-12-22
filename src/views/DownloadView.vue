<script setup lang="ts">
import { t } from '@/i18n'
</script>

<template>
  <v-container class="py-8">
    <v-card variant="flat" rounded="lg" class="download-card">
      <v-card-title class="text-h4">{{ t('page.download.title') }}</v-card-title>
      <v-card-text>
        {{ t('page.download.description') }}
      </v-card-text>
      <v-card-actions>
        <v-btn color="primary" variant="tonal" disabled>
          {{ t('page.download.comingSoon') }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>

<style scoped>
.download-card {
  max-width: 800px;
  margin-inline: auto;
  border: 1px solid #e7ebf2;
  animation: page-card-enter 550ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
}

@keyframes page-card-enter {
  from {
    opacity: 0;
    transform: translateY(18px) scale(0.985);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .download-card {
    animation: none;
  }
}
</style>
