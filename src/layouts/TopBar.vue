<template>
  <v-app-bar :elevation="0" class="px-4">
    <div class="nav-grid">
      <!-- 左：logo -->
      <div>
        <v-btn to="/" variant="text" class="px-2" :ripple="false">
          <img src="@/assets/logo.svg" alt="Linux Snow" class="logo-img" />
        </v-btn>
      </div>

      <!-- 中：4 个按钮 -->
      <nav class="d-flex ga-1">
        <v-btn variant="text">Home</v-btn>
        <v-btn variant="text">Arctic</v-btn>
        <v-btn variant="text">Antarctic</v-btn>
        <v-btn variant="text">Plasma</v-btn>
      </nav>

      <!-- 右：3 个按钮 -->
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

.logo-img {
  height: 40px; /* 按 bar 高度调，24~32 之间都行 */
  width: auto;
  display: block; /* 去掉 img 底部空隙 */
  flex-shrink: 0; /* 防止被压缩 */
}
</style>
