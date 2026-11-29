<script setup lang="ts">
import RetroButton from '@/components/RetroButton.vue'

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

        <div class="absolute">
    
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
            Back
            </RetroButton>
    
        </div>

        <section
            v-if="$route.path === '/play'"
            class="absolute inset-0 flex flex-col items-center
            justify-center text-center gap-6 p-6"
            >

            <h1 class="text-5xl lg:text-7xl handjet">
                ¡PLAY!
            </h1>

            <p class="text-xl lg:text-2xl handjet">
                ¿Listo para concocer tu Tama?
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



        <div class="absolute bottom-full left-[63%] md:bottom-[64%] lg:bottom-[250%] lg:left-[64%] pointer-events-auto">
            <RetroButton 
            to="/play/characters"
            class="m-4 text-transparent text-base lg:text-xl handjet"
                    color="#FFF15C"
                    light="#FFF9B5"
                    dark="#C9B52E"
                :opacity="4"
                :light-opacity="0.3"
                :dark-opacity="0.4"
            >
            Select
            </RetroButton>
        </div>

        <RouterView />
       
    </div>
</template>

<style scoped>

</style>