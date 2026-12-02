
<script setup lang="ts">
import RetroButton from '@/components/RetroButton.vue'
import { ArrowLeft } from '@lucide/vue'


</script>

<template>
<div class="relative min-h-screen">

    <img
     src="/images/pantalla.png"
     class="absolute inset-0 w-full h-full object-contain z-10 pointer-events-none"
    />

    <div v-if="$route.path === '/media'" class="absolute inset-0 flex items-center justify-center z-10">

        <div class="absolute top-0 left-0">
    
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
            <ArrowLeft :size="15" />
            </RetroButton>
            
        </div>

        <div class="flex flex-col items-center gap-4 md:gap-8 lg:gap-12 mb-17 md:mb-22 lg:mb-26">

        <RouterLink
            to="/media/videos"
            class="flex flex-col items-center gap-1 md:gap-2 md:-ml-8 lg:-ml-16 hover:scale-110 transition-transform"
        >
            <img
            src="/images/folder.png"
            class="w-16 h-16 md:w-24 md:h-24 lg:w-28 lg:h-28 object-contain"
            />
            <span class="text-black text-lg md:text-xl lg:text-2xl handjet">VIDEOS</span>
        </RouterLink>

            <div class="flex items-center justify-center gap-9 md:gap-16 lg:gap-28">

                <RouterLink
                to="/media/memes"
                class="flex flex-col items-center gap-1 md:mt-8 md:-ml-4 lg:mt-12 lg:-ml-8 hover:scale-110 transition-transform"
                >
                <img
                    src="/images/folder.png"
                    class="w-14 h-14 md:w-18 md:h-18 lg:w-20 lg:h-20 object-contain"
                />
                <span class="text-black text-lg md:text-xl lg:text-2xl handjet">MEMES</span>
                </RouterLink>

                <RouterLink
                to="/media/pixel"
                class="flex flex-col items-center gap-1 md:-mt-6 md:ml-4 lg:-mt-10 lg:ml-8 hover:scale-110 transition-transform"
                >
                <img
                    src="/images/folder.png"
                    class="w-14 h-14 md:w-18 md:h-18 lg:w-20 lg:h-20 object-contain"
                />
                <span class="text-black text-lg md:text-xl lg:text-2xl handjet">PIXEL-ART</span>
                </RouterLink>

            </div>
        </div>
    </div>
    <RouterView />

</div>


</template>

<style scoped>

</style>