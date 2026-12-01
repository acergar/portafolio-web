
<script setup lang="ts">
import RetroButton from '@/components/RetroButton.vue'
import { ArrowLeft } from '@lucide/vue'


</script>

<template>
<div class="relative min-h-screen">

    <div v-if="$route.path === '/media'" class="absolute inset-0 flex items-center justify-center">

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
        
        <div class="flex flex-col items-center gap-8">

        <RouterLink
            to="/media/videos"
            class="flex flex-col items-center gap-2 hover:scale-110 transition-transform"
        >
            <img
            src="/images/folder.png"
            class="w-28 h-28 object-contain"
            />
            <span class="text-black text-2xl handjet">VIDEOS</span>
        </RouterLink>

            <div class="flex items-center justify-center gap-16">

                <RouterLink
                to="/media/memes"
                class="flex flex-col items-center gap-2 hover:scale-110 transition-transform"
                >
                <img
                    src="/images/folder.png"
                    class="w-20 h-20 object-contain"
                />
                <span class="text-black text-2xl handjet">MEMES</span>
                </RouterLink>

                <RouterLink
                to="/media/pixel"
                class="flex flex-col items-center gap-2 hover:scale-110 transition-transform"
                >
                <img
                    src="/images/folder.png"
                    class="w-20 h-20 object-contain"
                />
                <span class="text-black text-2xl handjet">PIXEL-ART</span>
                </RouterLink>

            </div>
        </div>
    </div>
    <RouterView />

</div>

</template>

<style scoped>

</style>