// src/router/routes.js

const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        name: 'tasks',
        component: () => import('pages/IndexPage.vue')
      },
      {
        path: 'decision',
        name: 'decision',
        component: () => import('pages/DecisionPage.vue')
      }
    ]
  },

  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue')
  }
]

export default routes
