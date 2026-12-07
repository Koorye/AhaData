import { createApp } from 'vue'
import HardwarePage from './pages/HardwarePage.vue'
import { vReveal } from './composables/useReveal'
import { initTheme } from './composables/useTheme'
import './styles/tokens.css'
import './styles/base.css'

initTheme()
createApp(HardwarePage).directive('reveal', vReveal).mount('#app')
