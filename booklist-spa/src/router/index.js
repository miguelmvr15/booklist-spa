import { createRouter, createWebHistory } from 'vue-router'

import InicioView from '../views/InicioView.vue'
import ListaLibros from '../views/ListaLibros.vue'
import DetalleLibro from '../views/DetalleLibro.vue'

const routes = [
  {
    path: '/',
    component: InicioView
  },
  {
    path: '/libros',
    component: ListaLibros
  },
  {
    path: '/libro/:id',
    component: DetalleLibro
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router