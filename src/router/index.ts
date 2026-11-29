import About from "@/pages/about/About.vue";
import Care from "@/pages/play/care/Care.vue";
import Filmoteca from "@/pages/filmoteca/Filmoteca.vue";
import Home from "@/pages/home/Home.vue";
import Warning from "@/pages/home/Warning.vue";
import Play from "@/pages/play/Play.vue";
import Select from "@/pages/play/select/Select.vue";


import { createRouter, createWebHashHistory } from "vue-router";
import Lab from "@/pages/laboratory/Lab.vue";


export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'warning',
      component: Warning
    },
     {
      path: '/home',
      name: 'home',
      component: Home
    },
    {
      path: '/video',
      name: 'video',
      component: Filmoteca
    },
    {
      path: '/play',
      name: 'play',
      component: Play,
      children: [
        {
          path: 'characters',
          name: 'characters',
          component: Select
        },
        {
          path: 'care',
          name: 'care',
          component: Care
        },
      ]
    },
    {
      path: '/about',
      name: 'about',
      component: About
    },
       {
      path: '/lab',
      name: 'laboratory',
      component: Lab
    },
    {
      path: '/:patchMatch(.*)',
      redirect: '/'
    }
  ]
})