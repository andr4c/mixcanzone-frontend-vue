import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import AboutView from "../views/AboutView.vue";
import SignUpView from "../views/SignUpView.vue";
import SignInView from "../views/SignInView.vue";
import GetSongs from "@/components/GetSongs.vue";
import QuizView from "@/views/QuizView.vue";
import ProfileView from "@/views/ProfileView.vue";
import GetPlaylist from "@/components/GetPlaylist.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
    },
    {
      path: "/about",
      name: "about",
      component: AboutView,
    },
    {
      path: "/signup",
      name: "sign up",
      component: SignUpView,
    },
    {
      path: "/signin",
      name: "sign in",
      component: SignInView,
    },
    {
      path: "/playlist",
      name: "playlist",
      component: GetPlaylist,
    },
    {
      path: "/quiz",
      name: "quiz",
      component: QuizView
    },
    {
      path: "/profile",
      name: "profile",
      component: ProfileView
    }
  ],
});

export default router;
