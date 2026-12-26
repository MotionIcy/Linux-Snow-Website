<script setup lang="ts">
import EditionIntro from '@/components/EditionIntro.vue'
import editionIcon from '@/assets/logos/logo-edition-arctic.svg'
import editionLogo from '@/assets/logos/logo-linuxsnow-arctic.svg'
</script>

<template>
  <EditionIntro
    edition="Arctic"
    accent="#39C98A"
    :icon="editionIcon"
    :logo="editionLogo"
    description="基于 Ubuntu 26.04 LTS 与 GNOME，预配置仿 Windows 布局和绿色主题，安装完成即可直接使用。"
  />
</template>
