import { createVuetify } from 'vuetify'
// 只导入项目实际使用的组件，避免把整套 Vuetify 打进产物体积
import {
  VAlert,
  VApp,
  VAppBar,
  VAvatar,
  VBtn,
  VCard,
  VCardActions,
  VCardItem,
  VCardSubtitle,
  VCardText,
  VCardTitle,
  VChip,
  VCol,
  VContainer,
  VDivider,
  VFadeTransition,
  VIcon,
  VList,
  VListItem,
  VListSubheader,
  VMain,
  VMenu,
  VNavigationDrawer,
  VRow,
} from 'vuetify/components'

const vuetify = createVuetify({
  // 显式注册所有在模板中使用的组件
  components: {
    VAlert,
    VApp,
    VAppBar,
    VAvatar,
    VBtn,
    VCard,
    VCardActions,
    VCardItem,
    VCardSubtitle,
    VCardText,
    VCardTitle,
    VChip,
    VCol,
    VContainer,
    VDivider,
    VFadeTransition,
    VIcon,
    VList,
    VListItem,
    VListSubheader,
    VMain,
    VMenu,
    VNavigationDrawer,
    VRow,
  },
  icons: {
    // 使用 @mdi/font 图标集
    defaultSet: 'mdi',
  },
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        // 自定义页面背景与文字颜色，组件通过 --v-theme-* 变量读取
        colors: {
          background: '#F5F7FA',
          surface: '#FFFFFF',
          'on-background': '#23324D',
          'on-surface': '#23324D',
        },
      },
    },
  },
})

export default vuetify
