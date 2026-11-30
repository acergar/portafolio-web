
<script setup lang="ts">
import RetroButton from '@/components/RetroButton.vue'
import { ArrowLeft } from '@lucide/vue'


</script>

<template>
    <div>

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
        
        <div
            class="fixed inset-0 z-40 flex flex-col items-center
                    justify-center gap-0 px-4
                    md:flex-row md:gap-0"
         >

            <div
                class="flex items-center justify-center
                    bg-orange-100 border-4 border-orange-400 rounded-none shadow-md
                    px-5 py-5 sm:px-8 sm:py-6 md:px-6 md:py-5 lg:px-8 lg:py-6 max-w-[90vw] md:max-w-xl"
            >

                <div class="md:hidden">
                    <p class="handjet text-2xl sm:text-3xl font-bold text-black text-center">
                        Página aún en desarrollo...
                    </p>
                </div>

                <div class="hidden md:flex flex-col gap-1">
                    <p class="handjet text-xl lg:text-2xl xl:text-3xl font-bold text-black">
                        Estamos trabajando en ello...
                    </p>

                    <p class="handjet text-base lg:text-lg text-yellow-800 max-w-md">
                        Esta página todavía está en desarrollo. Estamos preparando
                        nuevas funciones y contenidos para que puedas disfrutar
                        de la experiencia completa. ¡Gracias por tu paciencia!
                    </p>
                </div>

            </div>

            <img
                src="/images/cono.webp"
                class="h-auto object-contain w-35 mt-6 md:w-20 md:ml-6 md:mt-none lg:w-28"
            />

        </div>

    </div>
</template>

<style scoped>

</style>