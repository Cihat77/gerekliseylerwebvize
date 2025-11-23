import { createApp } from 'vue'
import { createPinia } from 'pinia' // Proje kurulumunda Pinia seçtiysek

import App from './App.vue'
import router from './router'

// Yeni bir app oluştur
const app = createApp(App)

// Eklentileri kullan
app.use(createPinia())
app.use(router)

// Uygulamayı index.html'deki #app div'ine bağla
app.mount('#app')