<script setup lang="ts">
import EditionIntro from '@/components/EditionIntro.vue'
import editionIcon from '@/assets/logos/logo-edition-plasma.svg'
import editionLogo from '@/assets/logos/logo-linuxsnow-plasma.svg'
</script>

<template>
  <EditionIntro
    edition="Plasma"
    accent="#4C8DFF"
    :icon="editionIcon"
    :logo="editionLogo"
    description="基于 Ubuntu 26.04 LTS 与 KDE Plasma，提供灵活桌面布局和蓝色主题，安装完成即可直接使用。"
  />
</template>
