import { createRouter, createWebHistory } from "vue-router";
import Home from "@/views/Home.vue";
import SignUpView from "@/views/SignUp.vue";
import LoginView from "@/views/Login.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/signup",
    name: "SignUp",
    component: SignUpView,
  },
  {
    path: "/login",
    name: "Login",
    component: LoginView,
  },
  {
    path: "/courses",
    name: "Courses",
    component: () => import("@/views/CoursesView.vue"),
  },
  {
    path: "/about",
    name: "About",
    component: () => import("@/views/AboutView.vue"),
  },
  {
    path: "/pricing",
    name: "Pricing",
    component: () => import("@/views/PricingView.vue"),
  },
  {
    path: "/contact",
    name: "Contact",
    component: () => import("@/views/ContactView.vue"),
  },
];

const router = createRouter({
  history: createWebHistory('/SkillNest/'),
  routes,
});

export default router;
