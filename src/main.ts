import { createApp } from 'vue'
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import 'unfonts.css'
import './styles.css'
import App from './App.vue'
import router from './router'
import vuetify from './plugins/vuetify'
import { setLocale } from './i18n'

setLocale('zh')

createApp(App).use(vuetify).use(router).mount('#app')
