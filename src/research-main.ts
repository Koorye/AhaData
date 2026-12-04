import { createApp } from 'vue'
import ResearchPage from './pages/ResearchPage.vue'
import { vReveal } from './composables/useReveal'
import { initTheme } from './composables/useTheme'
import './styles/tokens.css'
import './styles/base.css'

initTheme()
createApp(ResearchPage).directive('reveal', vReveal).mount('#app')
