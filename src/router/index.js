import { createRouter, createWebHashHistory } from 'vue-router';

const routes = [
  { path: '/', name: 'Dashboard', component: () => import('../views/Dashboard.vue') },
  { path: '/children', name: 'Children', component: () => import('../views/Children.vue') },
  { path: '/appointments', name: 'Appointments', component: () => import('../views/Appointments.vue') },
  { path: '/progress', name: 'Progress', component: () => import('../views/Progress.vue') },
  { path: '/billing', name: 'Billing', component: () => import('../views/Billing.vue') },
  { path: '/messages', name: 'Messages', component: () => import('../views/Messages.vue') },
  { path: '/account', name: 'Account', component: () => import('../views/Account.vue') }
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  }
});

export default router;
