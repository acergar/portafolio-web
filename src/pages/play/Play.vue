<script setup lang="ts">
import RetroButton from '@/components/RetroButton.vue'
import { ArrowLeft } from '@lucide/vue'

</script>

<template>
    <div class="relative min-h-screen">

        <div>
            <img 
                class="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
                w-screen h-screen object-fill -z-10 opacity-95
                lg:w-[min(1300px,95vw)] lg:h-[min(740px,105dvh)]
                xl:w-[min(1300px,85vw)] xl:h-[min(840px,105dvh)]"
                src="/images/interior.png" 
                draggable="false"
            />
            
        </div>

        <div class="absolute z-50">
    
            <RetroButton
            to="/home"
            class="m-5 rounded-full text-black text-xs lg:text-sm vt323"
                color="gray"
                light="white"
                dark="black"
            :opacity="1"
            :light-opacity="0.7"
            :dark-opacity="0.3"
            >
            <ArrowLeft :size="15"/>
            </RetroButton>
    
        </div>

        <section
            v-if="$route.path === '/play'"
            class="absolute inset-0 flex flex-col items-center
            justify-center text-center gap-6 p-6"
            >

            <h1 class="text-4xl lg:text-7xl handjet">
                ¡TU AVENTURA COMIENZA AQUÍ!
            </h1>

            <p class="text-2xl lg:text-3xl handjet">
                ¿Preparado para jugar?
            </p>

            <RetroButton
                to="/play/characters"
                color="#FFF15C"
                light="#FFF9B5"
                dark="#C9B52E"
                :opacity="4"
                :light-opacity="0.3"
                :dark-opacity="0.4"
            >
            START
            </RetroButton>

        </section>

        <RouterView />
       
    </div>
</template>

<style scoped>

</style>