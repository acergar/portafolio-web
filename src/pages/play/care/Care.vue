
<script setup lang="ts">
// import RetroButton from '@/components/RetroButton.vue'
import { ref } from 'vue'

const selectedTamaId = localStorage.getItem('selectedTamaId')

const personaje = ref(
  selectedTamaId
    ? `/creatures/${String(selectedTamaId).padStart(2, '0')}.png`
    : ''
)
</script>

<template>
    <div>

        <div
        v-if="personaje"
        class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        >
        <img
            :src="personaje"
            class="w-45 h-45 lg:w-55 lg:h-55 object-contain drop-shadow-[4px_4px_0px_rgba(255,230,120,2)] contrast-130 brightness-110"
            draggable="false"
        />
        </div>

        <!-- <div class="jabon-animado"></div> -->


    </div>
</template>

<style scoped>

/* .jabon-animado {
  position: absolute;
  z-index: 20;

  width: 192px;
  height: 208px;

  left: 70%;
  top: 55%;

  background-image: url('/animations/jabon.png');
  background-size: 400% 200%;
  background-repeat: no-repeat;

  image-rendering: pixelated;

  animation: burbujas 1.2s steps(1) infinite;
}

@keyframes burbujas {
  0%    { background-position: 0% 0%; }
  12.5% { background-position: 33.33% 0%; }
  25%   { background-position: 66.66% 0%; }
  37.5% { background-position: 100% 0%; }
  50%   { background-position: 0% 100%; }
  62.5% { background-position: 33.33% 100%; }
  75%   { background-position: 66.66% 100%; }
  87.5% { background-position: 100% 100%; }
} */

</style>