import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import Fotografi from '../views/Fotografi.vue'
import FotografDetalji from '../views/FotografDetalji.vue'
import Klijenti from '../views/Klijenti.vue'
import KlijentDetalji from '../views/KlijentDetalji.vue'
import Dogadjaji from '../views/Dogadjaji.vue'
import DogadjajDetalji from '../views/DogadjajDetalji.vue'
import Najmovi from '../views/Najmovi.vue'

const routes = [
  { path: '/', component: Dashboard },
  { path: '/fotografi', component: Fotografi },
  { path: '/fotografi/:id', component: FotografDetalji },
  { path: '/klijenti', component: Klijenti },
  { path: '/klijenti/:id', component: KlijentDetalji },
  { path: '/dogadjaji', component: Dogadjaji },
  { path: '/dogadjaji/:id', component: DogadjajDetalji },
  { path: '/najmovi', component: Najmovi },
]

export default createRouter({ history: createWebHistory(), routes })
