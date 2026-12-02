
<script setup lang="ts">
import RetroButton from '@/components/RetroButton.vue'
import { ArrowLeft } from '@lucide/vue'
import { ref } from 'vue'
import { ChevronLeft, ChevronRight } from '@lucide/vue'

const imagenes = [
  '/images/memes/back(4).jpeg',
  '/images/memes/want(3).jpeg',
  '/images/memes/cry(1).jpeg',
  '/images/memes/evil(2).jpeg',
  '/images/memes/genz(9).jpeg',
  '/images/memes/gozarutchi(6).jpeg',
  '/images/memes/mametchi(7).jpeg',
  '/images/memes/me(5).jpeg',
  '/images/memes/sigma(10).jpeg',
  '/images/memes/thinking(11).jpeg',
]

const imagenActual = ref(0)

const cambiarImagen = (numero: number) => {
  imagenActual.value = (numero + imagenes.length) % imagenes.length
}

</script>


<template>
<div class="absolute inset-0">

    <div class="absolute top-0 left-0 z-20">
      <RetroButton
        to="/media"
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

    <div class="absolute inset-0 flex items-center justify-center">

      <div class="relative w-[min(100vw,114.4vh)] aspect-1000/874">

        <div class="absolute left-1/2 bottom-0 translate-y-full md:bottom-12 lg:bottom-10 md:-translate-y-full -translate-x-1/2 z-20 flex items-center justify-center gap-2 md:gap-3 pt-3 md:pt-0 md:pb-3">

            <button
                type="button"
                class="flex h-5 w-6 md:h-6 md:w-7 lg:h-7 lg:w-8 items-center justify-center rounded-none bg-gray-400 text-black border border-black shadow-[1px_1px_0_black,-1px_-1px_0_#d1d5db,inset_1px_1px_0_#e5e7eb,inset_-1px_-1px_0_#4b5564] transition-colors hover:bg-gray-300 active:translate-y-px"
                @click="cambiarImagen(imagenActual - 1)"
            >
                <ChevronLeft :size="15" class="md:w-4 md:h-4 lg:w-4.5 lg:h-4.5"/>
            </button>

            <div class="flex items-center justify-center gap-2 md:gap-3">
                <button
                v-for="(imagenes, numero) in imagenes"
                :key="numero"
                type="button"
                class="h-5 w-3 md:h-5 md:w-3.5 lg:h-6 lg:w-4 rounded-full border border-gray-800 shadow-[1px_1px_0_black,inset_1px_1px_0_#e5e7eb,inset_-1px_-1px_0_#4b5564]"
                :class="imagenActual === numero ? 'bg-gray-100' : 'bg-gray-500/60'"
                @click="cambiarImagen(numero)"
                ></button>
            </div>

            <button
                type="button"
                class="flex h-5 w-6 md:h-6 md:w-7 lg:h-7 lg:w-8 items-center justify-center rounded-none bg-gray-400 text-black border border-black shadow-[1px_1px_0_black,-1px_-1px_0_#d1d5db,inset_1px_1px_0_#e5e7eb,inset_-1px_-1px_0_#4b5564] transition-colors hover:bg-gray-300 active:translate-y-px"
                @click="cambiarImagen(imagenActual + 1)"
            >
                <ChevronRight :size="15" class="md:w-4 md:h-4 lg:w-4.5 lg:h-4.5"/>
            </button>

        </div>
        <div class="absolute left-[9.3%] top-[10.3%] w-[82%] h-[65.2%] overflow-hidden rounded-[8%] bg-black z-0">
            
            <img
                :key="imagenActual"
                :src="imagenes[imagenActual]"
                class="h-full w-full object-contain"
            />

        </div>
      </div>
    </div>
</div>
</template>


<style scoped>

</style>