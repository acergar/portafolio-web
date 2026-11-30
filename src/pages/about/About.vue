
<script setup lang="ts">
import RetroButton from '@/components/RetroButton.vue'
import { ref } from 'vue'
import { ArrowLeft } from '@lucide/vue'


const selectedTamaId = localStorage.getItem('selectedTamaId')

const personaje = selectedTamaId
  ? `/creatures/${String(selectedTamaId).padStart(2, '0')}.png`
  : '/creatures/01.png'

const posicion = ref({
  x: '79vw',
  y: '82vh'
})

const moverPersonaje = (event: MouseEvent) => {
 if (!follow.value) return

  posicion.value = {
    x: `${event.clientX}px`,
    y: `${event.clientY}px`
  }
}

const follow = ref(true)

const changerFollow = () => {
  follow.value = !follow.value
}

</script>

<template>
 <div
    class="relative min-h-screen w-full"
    @mousemove="moverPersonaje"
    @click="changerFollow"
  >
        <video
            autoplay
            muted
            loop
            playsinline
            class="fixed inset-0 w-full h-full object-cover blur-xs scale-105 z-0 pointer-events-none"
            >
            <source src="/images/estrellas.mp4" />
        </video>

        <div class="fixed top-5 left-5 z-60">
            <RetroButton
            to="/home"
            class="rounded-full text-black text-xs lg:text-sm vt323"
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
        class="relative z-10 flex flex-col items-center justify-center w-full max-w-5xl xl:max-w-6xl mx-auto px-6 lg:px-12 py-16 lg:py-24 gap-6 mt-4 lg:-mt-3"
        >
        <h1 class="text-5xl md:text-6xl lg:text-7xl handjet font-bold text-gray-800 halo">
            ABOUT
        </h1>

        <h2 class="text-2xl md:text-3xl lg:text-4xl handjet font-semibold text-gray-600 halo">
            Mucho más que una mascota virtual
        </h2>

        <div
            class="w-full space-y-5 text-base md:text-lg lg:text-xl handjet
                text-gray-700 leading-relaxed halo"
        >
            <p>
            ¡Bienvenido a nuestro pequeño
            <strong class="text-gray-900">universo virtual!</strong>
            Este proyecto nace como un homenaje al mundo Tamagotchi y
            a la nostalgia de las mascotas virtuales que marcaron
            nuestra infancia.
            </p>

            <p>
            A través de esta web podrás descubrir diferentes personajes,
            elegir a tu compañero,
            <strong class="text-gray-900">cuidarlo</strong>
            y explorar este pequeño mundo digital.
            </p>

            <p>
            Desarrollado como parte de un
            <strong class="text-gray-900">proyecto académico</strong>,
            este sitio web ha sido creado utilizando Vue 3, TypeScript,
            Vue Router, Tailwind CSS y Shadcn/ui, poniendo en práctica
            conocimientos de diseño, programación e interactividad.
            </p>

            <p>
            Agradecemos a todos los creadores y plataformas que han
            proporcionado recursos gráficos, audiovisuales y tipográficos
            utilizados, así como a quienes han servido de inspiración
            durante su desarrollo.
            </p>

            <p class="font-bold text-gray-900 text-xl lg:text-2xl">
            ¡Gracias por jugar y cuidar de tu Tama!
            </p>
        </div>

        <p class="text-sm lg:text-base handjet italic text-gray-500 halo">
            Made with love, code and nostalgia.
        </p>
        </section>

        <img
        :src="personaje"
        :style="{
            left: posicion.x,
            top: posicion.y
        }"
        class="fixed opacity-85 z-0 w-20 h-20 object-contain
                pointer-events-none -translate-x-1/2 -translate-y-1/2
                transition-all duration-500 ease-in-out invert"
        />

  </div>

</template>


<style scoped>

.halo {
  paint-order: stroke fill;
  -webkit-text-stroke: 6px white;
}

</style>