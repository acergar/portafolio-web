import About from "@/pages/about/About.vue";
import Care from "@/pages/play/care/Care.vue";
import Filmoteca from "@/pages/filmoteca/Filmoteca.vue";
import Home from "@/pages/home/Home.vue";
import Warning from "@/pages/home/Warning.vue";
import Play from "@/pages/play/Play.vue";
import Select from "@/pages/play/select/Select.vue";
import Lab from "@/pages/laboratory/Lab.vue";
import Memes from "@/pages/filmoteca/memes/Memes.vue";
import Pixel from "@/pages/filmoteca/pixel-art/Pixel.vue";
import Videos from "@/pages/filmoteca/videos/Videos.vue";

import { createRouter, createWebHashHistory } from "vue-router";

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
      path: '/media',
      name: 'media',
      component: Filmoteca,
      children: [
        {
          path: 'memes',
          name: 'memes',
          component: Memes,
        },
        {
          path: 'pixel',
          name: 'pixel-art',
          component: Pixel
        },
        {
          path: 'videos',
          name: 'videos',
          component: Videos
        }
      ]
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