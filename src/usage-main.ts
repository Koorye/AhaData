import { createApp } from 'vue'
import UsagePage from './UsagePage.vue'
import { initTheme } from './composables/useTheme'
import './styles/tokens.css'
import './styles/base.css'

initTheme()
createApp(UsagePage).mount('#app')
