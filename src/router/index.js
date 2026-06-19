import { createRouter, createWebHashHistory } from 'vue-router';
import Clients from '../views/Clients.vue';
import ClientDetail from '../views/ClientDetail.vue';
import Scheduling from '../views/Scheduling.vue';
import Staff from '../views/Staff.vue';
import Billing from '../views/Billing.vue';
import Financial from '../views/Financial.vue';

const routes = [
  { path: '/', redirect: '/clients' },
  { path: '/clients', name: 'Clients', component: Clients },
  { path: '/clients/:id', name: 'ClientDetail', component: ClientDetail, props: true },
  { path: '/scheduling', name: 'Scheduling', component: Scheduling },
  { path: '/staff', name: 'Staff', component: Staff },
  { path: '/billing', name: 'Billing', component: Billing },
  { path: '/financial', name: 'Financial', component: Financial },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  }
});

export default router;
