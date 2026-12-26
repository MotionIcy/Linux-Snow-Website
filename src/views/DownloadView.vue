<script setup lang="ts">
import PageCard from '@/components/PageCard.vue'
import { t } from '@/i18n'
</script>

<template>
  <PageCard :title="t('page.download.title')">
    <p class="mb-0">{{ t('page.download.description') }}</p>
    <v-alert
      type="info"
      variant="tonal"
      density="comfortable"
      class="mt-4"
      :text="t('page.download.comingSoon')"
    />
  </PageCard>
</template>
