import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Gallery from '../pages/Gallery.vue'
import AddArtwork from '../pages/AddArtwork.vue'
import EditArtwork from '../pages/EditArtwork.vue'
import ApiArt from '../pages/ApiArt.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/gallery', component: Gallery },
  { path: '/add', component: AddArtwork },
  { path: '/edit/:id', component: EditArtwork, props: true },
  { path: '/api-art', component: ApiArt },
]

export default createRouter({
  history: createWebHistory(),
  routes
})
