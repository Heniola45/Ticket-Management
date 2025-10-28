import { createRouter, createWebHistory } from 'vue-router';
import LandingPage from '../pages/landingpage/LandingPage.vue';
import Login from '../pages/authenticationscreen/Login.vue';
import Register from '../pages/authenticationscreen/Register.vue';
import Dashboard from '../pages/dashboard/Dashboard.vue';
import Tickets from '../pages/ticket/Tickets.vue';

// Define routes
const routes = [
  { path: '/', component: LandingPage },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { 
    path: '/dashboard', 
    component: Dashboard,
    meta: { requiresAuth: true } // protected route
  },
  { 
    path: '/tickets', 
    component: Tickets,
    meta: { requiresAuth: true } // protected route
  },
];

// Create router
const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Global navigation guard for protected routes
router.beforeEach((to, from, next) => {
  const user = JSON.parse(localStorage.getItem('currentUser')); // replace with your auth logic

  if (to.meta.requiresAuth && !user) {
    next('/login'); // redirect to login if not authenticated
  } else {
    next(); // allow navigation
  }
});

export default router;
