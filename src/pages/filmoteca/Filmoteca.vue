
<script setup lang="ts">
import RetroButton from '@/components/RetroButton.vue'
import { ArrowLeft } from '@lucide/vue'


</script>

<template>
<div class="relative min-h-screen">

    <div class="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div class="relative w-[min(100vw,114.4vh)] aspect-1000/874">
            <img
            src="/images/fondo-windows.webp"
            class="absolute left-[7%] top-[10%] z-0 h-[81%] w-[85%] object-cover pointer-events-none opacity-85"
            />
        </div>
    </div>

    <div class="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
        <div class="relative w-[min(100vw,114.4vh)] aspect-1000/874">

            <img
            src="/images/pantalla.png"
            class="absolute inset-0 z-10 h-full w-full object-contain pointer-events-none"
            />

            <img
            src="/images/pegatina(1).png"
            class="absolute left-[2%] top-[20%] z-20 w-[16%] object-contain pointer-events-none md:left-[-8%] md:top-[10%] md:w-[19%]"
            />

            <img
            src="/images/pegatina(3).png"
            class="absolute right-[2%] top-[50%] z-20 w-[18%] object-contain pointer-events-none md:right-[-8%] md:top-[65%] md:w-[23%]"
            />

        </div>
    </div>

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
            <span class="text-black text-xl md:text-3xl handjet [text-shadow:1px_1px_0_white,-1px_1px_0_white,1px_-1px_0_white,-1px_-1px_0_white,0_2px_0_white,2px_0_0_white,-2px_0_0_white,0_-2px_0_white]"
            >
            VIDEOS
            </span>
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
                <span class="text-black text-xl md:text-3xl handjet [text-shadow:1px_1px_0_white,-1px_1px_0_white,1px_-1px_0_white,-1px_-1px_0_white,0_2px_0_white,2px_0_0_white,-2px_0_0_white,0_-2px_0_white]"
                >
                MEMES
                </span>
                </RouterLink>

                <RouterLink
                to="/media/pixel"
                class="flex flex-col items-center gap-1 md:-mt-6 md:ml-4 lg:-mt-10 lg:ml-8 hover:scale-110 transition-transform"
                >
                <img
                    src="/images/folder.png"
                    class="w-14 h-14 md:w-18 md:h-18 lg:w-20 lg:h-20 object-contain"
                />
                <span class="text-black text-xl md:text-3xl handjet [text-shadow:1px_1px_0_white,-1px_1px_0_white,1px_-1px_0_white,-1px_-1px_0_white,0_2px_0_white,2px_0_0_white,-2px_0_0_white,0_-2px_0_white]"
                >
                PIXEL-ART
                </span>
                </RouterLink>

            </div>
        </div>
    </div>
    <RouterView />
</div>
</template>


<style scoped>

</style>