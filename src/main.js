import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/main.css' // <-- PASTIKAN BARIS INI ADA!

const app = createApp(App)
app.use(router)
app.mount('#app')