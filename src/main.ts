import { createApp } from 'vue'
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import 'unfonts.css'
import './styles.css'
import App from './App.vue'
import router from './router'
import vuetify from './plugins/vuetify'

createApp(App).use(vuetify).use(router).mount('#app')
