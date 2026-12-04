import { createApp } from 'vue'
import MemberPage from './pages/MemberPage.vue'
import { vReveal } from './composables/useReveal'
import { initTheme } from './composables/useTheme'
import './styles/tokens.css'
import './styles/base.css'

initTheme()
createApp(MemberPage).directive('reveal', vReveal).mount('#app')
