<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<template>
  <v-container class="py-8">
    <v-card variant="outlined" rounded="lg" class="page-card">
      <v-card-item class="pb-0">
        <template #title>
          <h1 class="text-h4">{{ title }}</h1>
        </template>
      </v-card-item>
      <v-card-text v-if="$slots.default" class="pt-4">
        <slot />
      </v-card-text>
      <v-card-actions v-if="$slots.actions" class="px-4 pb-4">
        <slot name="actions" />
      </v-card-actions>
    </v-card>
  </v-container>
</template>

<style scoped>
.page-card {
  max-width: 800px;
  margin-inline: auto;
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
  .page-card {
    animation: none;
  }
}
</style>
