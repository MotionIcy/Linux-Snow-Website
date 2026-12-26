<script setup lang="ts">
import PageCard from '@/components/PageCard.vue'
import { t } from '@/i18n'
</script>

<template>
  <PageCard :title="t('page.about.title')">
    <p class="mb-0">{{ t('page.about.description') }}</p>
  </PageCard>
</template>
