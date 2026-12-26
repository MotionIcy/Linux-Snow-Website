import { createVuetify } from 'vuetify'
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
    defaultSet: 'mdi',
  },
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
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
