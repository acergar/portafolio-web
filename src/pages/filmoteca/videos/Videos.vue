
<script setup lang="ts">
import { ref } from 'vue'
import RetroButton from '@/components/RetroButton.vue'
import { ArrowLeft, ChevronLeft, ChevronRight } from '@lucide/vue'

const videoActual = ref(1)
const reproduciendo = ref(false)
const video = ref<HTMLVideoElement | null>(null)

const cambiarVideo = (numero: number) => {
  videoActual.value = numero
  reproduciendo.value = false
}

const cambiarEstado = async () => {
  if (!video.value) return

  if (video.value.paused) {
    try {
      await video.value.play()
    } catch (error) {
      console.error('No se pudo reproducir el vídeo:', error)
    }
  } else {
    video.value.pause()
  }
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
                @click="cambiarVideo(videoActual === 1 ? 6 : videoActual - 1)"
            >
                <ChevronLeft :size="15" class="md:w-4 md:h-4 lg:w-4.5 lg:h-4.5"/>
            </button>

            <div class="flex items-center justify-center gap-2 md:gap-3">
                <button
                v-for="numero in 6"
                :key="numero"
                type="button"
                class="h-5 w-3 md:h-5 md:w-3.5 lg:h-6 lg:w-4 rounded-full border border-gray-800 shadow-[1px_1px_0_black,inset_1px_1px_0_#e5e7eb,inset_-1px_-1px_0_#4b5564]"
                :class="videoActual === numero ? 'bg-gray-100' : 'bg-gray-500/60'"
                @click="cambiarVideo(numero)"
                ></button>
            </div>

            <button
                type="button"
                class="flex h-5 w-6 md:h-6 md:w-7 lg:h-7 lg:w-8 items-center justify-center rounded-none bg-gray-400 text-black border border-black shadow-[1px_1px_0_black,-1px_-1px_0_#d1d5db,inset_1px_1px_0_#e5e7eb,inset_-1px_-1px_0_#4b5564] transition-colors hover:bg-gray-300 active:translate-y-px"
                @click="cambiarVideo(videoActual === 6 ? 1 : videoActual + 1)"
            >
                <ChevronRight :size="15" class="md:w-4 md:h-4 lg:w-4.5 lg:h-4.5"/>
            </button>

        </div>

        <div class="absolute left-[10%] top-[10.3%] w-[80%] h-[65.2%] overflow-hidden rounded-[8%] bg-black z-0">

            <video
                ref="video"
                :key="videoActual"
                :src="`/videos/filmoteca/(${videoActual}).mp4`"
                class="absolute inset-0 w-full h-full object-contain"
                playsinline
                @play="reproduciendo = true"
                @pause="reproduciendo = false"
                @ended="reproduciendo = false"
            ></video>

            <div class="absolute inset-0">

                <button
                type="button"
                aria-label="Reproducir o pausar"
                class="absolute inset-0 z-10 flex items-center justify-center bg-black/40 transition-opacity duration-300"
                :class="reproduciendo ? 'opacity-0 hover:opacity-100' : 'opacity-100'"
                @click="cambiarEstado"
                >
                <span
                    class="flex h-12 w-12 md:h-14 md:w-14 lg:h-16 lg:w-16 items-center justify-center border-2 border-gray-800/60 bg-gray-500 text-black shadow-[1px_1px_0_rgba(0,0,0,0.45),-1px_-1px_0_rgba(209,213,219,0.45),inset_2px_2px_0_rgba(229,231,235,0.3),inset_-2px_-2px_0_rgba(75,85,99,0.8)] transition-transform active:translate-y-1"
                >
                    <span v-if="!reproduciendo" class="text-white ml-1 text-2xl md:text-3xl lg:text-4xl">▶</span>
                    <span v-else class="text-white text-2xl md:text-3xl lg:text-4xl">Ⅱ</span>
                </span>
                </button>
                
            </div>
        </div>
      </div>
    </div>
</div>
</template>


<style scoped>

</style>