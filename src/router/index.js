import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "../stores/auth";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/login",
      name: "Login",
      component: () => import("../views/Login.vue"),
      meta: { requiresAuth: false },
    },
    {
      path: "/register",
      name: "Register",
      component: () => import("../views/Register.vue"),
      meta: { requiresAuth: false },
    },
    {
      path: "/forgot-password",
      name: "ForgotPassword",
      component: () => import("../views/ForgotPassword.vue"),
      meta: { requiresAuth: false },
    },
    {
      path: "/reset-password",
      name: "ResetPassword",
      component: () => import("../views/ResetPassword.vue"),
      meta: { requiresAuth: false },
    },
    {
      path: "/",
      name: "Home",
      component: () => import("../views/Home.vue"),
      meta: { requiresAuth: true },
    },
    {
      path: "/livres",
      name: "Livres",
      component: () => import("../views/Livres.vue"),
      meta: { requiresAuth: true },
    },
    {
      path: "/auteurs",
      name: "Auteurs",
      component: () => import("../views/Auteurs.vue"),
      meta: { requiresAuth: true, requiresAdmin: true },
    },
    {
      path: "/editeurs",
      name: "Editeurs",
      component: () => import("../views/Editeurs.vue"),
      meta: { requiresAuth: true, requiresAdmin: true },
    },
    {
      path: "/categories",
      name: "Categories",
      component: () => import("../views/Categories.vue"),
      meta: { requiresAuth: true, requiresAdmin: true },
    },
    {
      path: "/users",
      name: "Users",
      component: () => import("../views/Users.vue"),
      meta: { requiresAuth: true, requiresSuperAdmin: true },
    },
    {
      path: "/profile",
      name: "Profile",
      component: () => import("../views/Profile.vue"),
      meta: { requiresAuth: true },
    },
    {
      path: "/settings",
      name: "Settings",
      component: () => import("../views/Settings.vue"),
      meta: { requiresAuth: true },
    },
    {
      path: "/help",
      name: "Help",
      component: () => import("../views/Help.vue"),
      meta: { requiresAuth: true },
    },
  ],
});

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next({ name: "Login" });
  } else if (
    to.meta.requiresAdmin &&
    !authStore.isAdmin &&
    !authStore.isSuperAdmin
  ) {
    next({ name: "Home" });
  } else if (to.meta.requiresSuperAdmin && !authStore.isSuperAdmin) {
    next({ name: "Home" });
  } else {
    next();
  }
});

export default router;
