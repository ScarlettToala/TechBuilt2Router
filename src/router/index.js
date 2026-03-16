import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Catalogo  de productos',
      component: () => import('../views/CatalogView.vue'),
    },
    {
      path: '/cart',
      name: 'Carrito',
      component: () => import('../views/CartView.vue'),
    }

  ],
})

export default router
