<script setup lang="ts">
import EditionIntro from '@/components/EditionIntro.vue'
import editionIcon from '@/assets/logos/logo-edition-antarctic.svg'
import editionLogo from '@/assets/logos/logo-linuxsnow-antarctic.svg'
</script>

<template>
  <EditionIntro
    edition="Antarctic"
    accent="#E5484D"
    :icon="editionIcon"
    :logo="editionLogo"
    description="基于 Ubuntu 26.04 LTS 与 GNOME，预配置仿 macOS 布局和红色主题，安装完成即可直接使用。"
  />
</template>
