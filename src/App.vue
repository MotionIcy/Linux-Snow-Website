<template>
  <v-app>
    <top-bar />
    <v-main>
      <router-view v-slot="{ Component }">
        <v-slide-x-transition mode="out-in">
          <component :is="Component" />
        </v-slide-x-transition>
      </router-view>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import './layouts/TopBar.vue'
import TopBar from './layouts/TopBar.vue'
</script>
