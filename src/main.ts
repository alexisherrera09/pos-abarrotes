/**
 * @fileoverview Punto de entrada principal de la aplicación POS Abarrotes
 * @copyright Copyright (c) 2026 Ing. Alexis Salvador Herrera Garcia, DTM
 * @license MIT
 */

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { initializeData } from './data/seed'
import './assets/styles/main.css'

// Inicializar datos semilla
initializeData()

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

app.mount('#app')
