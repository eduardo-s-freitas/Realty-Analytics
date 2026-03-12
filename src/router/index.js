import { createWebHistory, createRouter } from 'vue-router'

import InitialPage from '../views/InitialPage.vue'
import AboutUs from '../views/AboutUs.vue'
import CompareCities from '../views/CompareCities.vue'
import ExploreCities from '../views/ExploreCities.vue'
import FAQs from '../views/FAQs.vue'
import ShowCharts from '../views/ShowCharts.vue'
import ShowDashboard from '../views/ShowDashboard.vue'
import ShowMaps from '../views/ShowMaps.vue'
import ShowTemporal from '../views/ShowTemporal.vue'
import Support from '../views/Support.vue'

const routes = [
  { path: '/', component: InitialPage},
  { path: '/about-us', component: AboutUs},
  { path: '/compare-cities/:city1/:city2', component: CompareCities, name : 'compare-cities'},
  { path: '/charts/:city', component: ShowCharts, name : 'charts'},
  { path: '/dashboard/:city', component: ShowDashboard, name : 'dashboard'},
  { path: '/explore-cities', component: ExploreCities },
  { path: '/faqs', component: FAQs },
  { path: '/maps/:city', component: ShowMaps, name : 'maps'},
  { path: '/temporal/:city', component: ShowTemporal, name: 'temporal' },
  { path: '/support', component: Support},
]


const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router

