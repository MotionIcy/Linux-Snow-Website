import { createApp } from 'vue'
import 'vuetify/styles'
import './styles.css'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import '@mdi/font/css/materialdesignicons.css'
import 'unfonts.css'
import App from './App.vue'
import router from './router'
import { setLocale } from './i18n'

const vuetify = createVuetify({
  components,
  directives,
  icons: {
    defaultSet: 'mdi',
  },
})

setLocale('zh')

createApp(App).use(vuetify).use(router).mount('#app')
