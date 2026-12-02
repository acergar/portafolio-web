
<script setup lang="ts">
import { ref, nextTick } from 'vue'

const selectedTamaId = localStorage.getItem('selectedTamaId')

const personaje = ref(
  selectedTamaId
    ? `/creatures/${String(selectedTamaId).padStart(2, '0')}.png`
    : ''
)

const animacionActiva = ref('')
let temporizador: ReturnType<typeof setTimeout> | undefined

const duraciones = {
  comida: 2000,
  jabon: 1800,
  caricia: 1200
}

async function activarAnimacion(nombre: keyof typeof duraciones) {
  clearTimeout(temporizador)

  animacionActiva.value = ''
  await nextTick()

  animacionActiva.value = nombre

  temporizador = setTimeout(() => {
    animacionActiva.value = ''
  }, duraciones[nombre])
}

</script>

<template>
  <div>
    <div
      v-if="personaje"
      class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
    >
      <img
        :src="personaje"
        class="w-45 h-45 lg:w-55 lg:h-55 object-contain
               drop-shadow-[4px_4px_0px_rgba(255,230,120,2)]
               contrast-130 brightness-110"
        draggable="false"
      />
    </div>

    <div
      v-if="animacionActiva === 'jabon'"
      class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
    >
      <div class="w-26 h-30 jabon-movimiento">
        <div class="w-full h-full jabon-animado"></div>
      </div>
    </div>

    <div
      v-if="animacionActiva === 'comida'"
      class="absolute left-[40%] top-[54%] -translate-x-1/2 -translate-y-1/2 z-20 w-26 h-30 comida-animada"
    ></div>

    <div
      v-if="animacionActiva === 'caricia'"
      class="absolute left-1/2 top-[40%] z-20 w-28 h-28 mano-animada"
    >
      <img
        src="/animations/mano.png"
        class="w-full h-full object-contain"
        draggable="false"
      />
    </div>

    <div
      class="absolute bottom-[14%] lg:bottom-[12%] left-1/2 -translate-x-1/2 flex items-center gap-10 md:gap-25 lg:gap-40 z-30"
    >
      <button
        @click="activarAnimacion('jabon')"
        class="relative w-16 h-16 flex items-center justify-center bg-transparent border-0 active:scale-90 transition-transform duration-100"
        >
        <span 
        class="absolute -inset-4 bg-[#a8d8ff] rotate-10 [clip-path:polygon(50%_0%,61%_25%,85%_15%,75%_39%,100%_50%,75%_61%,85%_85%,61%_75%,50%_100%,39%_75%,15%_85%,25%_61%,0%_50%,25%_39%,15%_15%,39%_25%)]"
        >
        </span>
        <img
          src="/images/icono1.png"
          class="relative z-10 w-14 h-14 object-contain blur-[0.4px]"
          draggable="false"
        />
      </button>

      <button
        @click="activarAnimacion('comida')"
        class="relative w-16 h-16 flex items-center justify-center bg-transparent border-0 active:scale-90 transition-transform duration-100"      
      >
        <span 
        class="absolute -inset-4 bg-[#a8d8ff] rotate-10 [clip-path:polygon(50%_0%,61%_25%,85%_15%,75%_39%,100%_50%,75%_61%,85%_85%,61%_75%,50%_100%,39%_75%,15%_85%,25%_61%,0%_50%,25%_39%,15%_15%,39%_25%)]"
        >
        </span>
        <img
          src="/images/icono2.png"
          class="relative z-10 w-14 h-14 object-contain blur-[0.5px]"
          draggable="false"
        />
      </button>

      <button
        @click="activarAnimacion('caricia')"
        class="relative w-16 h-16 flex items-center justify-center bg-transparent border-0 active:scale-90 transition-transform duration-100"      
      >
        <span 
        class="absolute -inset-4 bg-[#a8d8ff] rotate-10 [clip-path:polygon(50%_0%,61%_25%,85%_15%,75%_39%,100%_50%,75%_61%,85%_85%,61%_75%,50%_100%,39%_75%,15%_85%,25%_61%,0%_50%,25%_39%,15%_15%,39%_25%)]"
        >
        </span>
        <img
          src="/images/icono3.png"
          class="relative z-10 w-14 h-14 object-contain blur-[0.6px]"
          draggable="false"
        />
      </button>
    </div>
  </div>
</template>

<style scoped>
.jabon-animado {
  background-image: url('/animations/jabon.png');
  background-size: 400% 200%;
  background-repeat: no-repeat;
  image-rendering: pixelated;
  animation: burbujas 1.8s steps(1) 1 forwards;
}

.comida-animada {
  background-image: url('/animations/comida.png');
  background-size: 400% 200%;
  background-repeat: no-repeat;
  image-rendering: pixelated;
  animation: comer 2.5s steps(1) 1 forwards;
}

.jabon-movimiento {
  animation: zigzag 1.8s ease-in-out 1 forwards;
}

.mano-animada {
  animation: acariciar 1.2s ease-in-out 1 forwards;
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
  100%  { background-position: 100% 100%; }
}

@keyframes comer {
  0%    { background-position: 0% 0%; }
  12.5% { background-position: 33.33% 0%; }
  25%   { background-position: 66.66% 0%; }
  37.5% { background-position: 100% 0%; }
  50%   { background-position: 0% 100%; }
  62.5% { background-position: 33.33% 100%; }
  75%   { background-position: 66.66% 100%; }
  87.5% { background-position: 100% 100%; }
  100%  { background-position: 100% 100%; }
}

@keyframes zigzag {
  0% {
    transform: translate(0, 0);
  }

  25% {
    transform: translate(25px, -20px);
  }

  50% {
    transform: translate(-25px, 10px);
  }

  75% {
    transform: translate(20px, 25px);
  }

  100% {
    transform: translate(0, 0);
  }
}

@keyframes acariciar {
  0% {
    transform: translate(-50%, 0);
  }

  50% {
    transform: translate(-20%, 40px);
  }

  100% {
    transform: translate(-50%, 0);
  }
}
</style>