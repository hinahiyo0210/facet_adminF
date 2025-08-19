import { createApp } from 'vue'
import App from './App.vue'

import { library } from '@fortawesome/fontawesome-svg-core'
import { fas } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

library.add(fas)

// inport global css
import '@/assets/style/index.css'

const Vue = createApp(App)

Vue.component('font-awesome-icon', FontAwesomeIcon)
Vue.mount('#app')
