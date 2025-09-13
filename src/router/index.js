// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router';

// Public / student pages
import Login from '../pages/Login.vue';
import StudentDashboard from '../pages/StudentDashboard.vue';
import Results from '../pages/Results.vue';
import Announcements from '../pages/Announcements.vue';
import Signup from '../pages/Signup.vue';

// Admin pages
import AdminDashboard from '../pages/admin/AdminDashboard.vue';
import AdminStudents from '../pages/admin/Students.vue';
import AdminStudentNew from '../pages/admin/StudentNew.vue';
import AdminAnnouncementNew from '../pages/admin/AnnouncementNew.vue';
import AdminResultsEntry from '../pages/admin/ResultsEntry.vue';

// 404 page
import NotFound from '../pages/NotFound.vue';

const routes = [
  // Public
  { path: '/login', name: 'login', component: Login, meta: { public: true } },
  { path: '/', redirect: '/login' },

  // Student
  { path: '/dashboard', name: 'dashboard', component: StudentDashboard },
  { path: '/results', name: 'results', component: Results },

  // Admin
  { path: '/admin', redirect: '/admin/dashboard' },
  { path: '/admin/dashboard', name: 'admin-dashboard', component: AdminDashboard, meta: { role: 'admin' } },
  { path: '/admin/students', name: 'admin-students', component: AdminStudents, meta: { role: 'admin' } },
  { path: '/admin/students/new', name: 'admin-students-new', component: AdminStudentNew, meta: { role: 'admin' } },
  { path: '/admin/announcements/new', name: 'admin-ann-new', component: AdminAnnouncementNew, meta: { role: 'admin' } },
  { path: '/admin/results', name: 'admin-results', component: AdminResultsEntry, meta: { role: 'admin' } },

  // Signup (first admin setup). Will be blocked by backend after first admin exists.
  { path: '/signup', name: 'signup', component: Signup, meta: { public: true } },

  // Announcements list (leave protected unless you want it public)
  { path: '/announcements', name: 'announcements', component: Announcements },

  // 404 catch-all (keep LAST)
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFound, meta: { public: true } },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});

// ---------- Global guard (auth + role gating + smart redirects) ----------
router.beforeEach((to, from, next) => {
  const isPublic = !!to.meta?.public;
  const token = localStorage.getItem('sp_token');
  const userStr = localStorage.getItem('sp_user');

  let currentUser = null;
  try {
    currentUser = userStr ? JSON.parse(userStr) : null;
  } catch {
    // corrupted storage; clear it
    localStorage.removeItem('sp_token');
    localStorage.removeItem('sp_user');
  }

  const hasSession = !!token && !!currentUser;

  // Require auth for non-public routes
  if (!isPublic && !hasSession) {
    return next({ name: 'login', query: { redirect: to.fullPath } });
  }

  // Role gating for admin-only routes
  if (to.meta?.role) {
    if (!currentUser || currentUser.role !== to.meta.role) {
      // send them to their home
      return next({ name: currentUser?.role === 'admin' ? 'admin-dashboard' : 'dashboard' });
    }
  }

  // If already logged in and visiting /login, bounce to the right place
  if (to.name === 'login' && hasSession) {
    const redirectTarget = to.query.redirect;
    if (typeof redirectTarget === 'string' && redirectTarget) {
      return next(redirectTarget);
    }
    return next({ name: currentUser.role === 'admin' ? 'admin-dashboard' : 'dashboard' });
  }

  next();
});

export default router;