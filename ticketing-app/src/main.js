import { createApp } from 'vue'
import App from './App.vue'
import router from './services/index.js'


import './style.css'

createApp(App).use(router).mount('#app')
 