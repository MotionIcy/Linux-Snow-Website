<template>
  <v-app-bar :elevation="0" class="px-4">
    <div class="nav-grid">
      <div>
        <v-btn to="/" variant="text" class="px-0 text-none">Linux Snow</v-btn>
      </div>

      <nav class="d-flex ga-1">
        <v-btn variant="text">Home</v-btn>
        <v-btn variant="text">Arctic</v-btn>
        <v-btn variant="text">Antarctic</v-btn>
        <v-btn variant="text">Plasma</v-btn>
      </nav>

      <div class="d-flex ga-1 justify-end">
        <v-btn variant="text">About</v-btn>
        <v-btn variant="text">Links</v-btn>
        <v-btn variant="flat" color="primary">Download</v-btn>
      </div>
    </div>
  </v-app-bar>
</template>

<style scoped>
.nav-grid {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  width: 100%;
}
</style>
