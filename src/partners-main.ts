import { createApp } from 'vue'
import PartnersPage from './pages/PartnersPage.vue'
import { vReveal } from './composables/useReveal'
import { initTheme } from './composables/useTheme'
import './styles/tokens.css'
import './styles/base.css'

initTheme()
createApp(PartnersPage).directive('reveal', vReveal).mount('#app')
