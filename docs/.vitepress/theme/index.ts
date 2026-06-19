import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './custom.css'

import Quiz from './components/Quiz.vue'
import SubnetCalc from './components/SubnetCalc.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Quiz', Quiz)
    app.component('SubnetCalc', SubnetCalc)
  },
} satisfies Theme
