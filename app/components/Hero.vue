<template>
  <section class="relative bg-gradient-to-br from-elegant-graphite via-elegant-black to-secondary-900 overflow-hidden">
    <div class="container mx-auto px-8 py-20 lg:py-32">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <!-- Lado Esquerdo - Texto -->
        <div class="text-left space-y-6">
          <h1 class="text-5xl lg:text-6xl font-elegant text-primary-500 leading-tight">
            Realce sua Beleza Natural
          </h1>
          <p class="text-xl text-elegant-pearl leading-relaxed">
            Descubra tratamentos estéticos exclusivos que transformam e valorizam sua beleza única. 
            Tecnologia de ponta aliada ao cuidado personalizado que você merece.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 pt-4">
            <ButtonPrimary @click="handleAgendarConsulta">
              Agendar Consulta
            </ButtonPrimary>
            <ButtonOutline @click="handleNossosServicos">
              Nossos Serviços
            </ButtonOutline>
          </div>
          
          <!-- Destaques -->
          <div class="grid grid-cols-3 gap-6 pt-8">
            <div class="text-center">
              <p class="text-3xl font-bold text-primary-500">10+</p>
              <p class="text-sm text-secondary-400">Anos de Experiência</p>
            </div>
            <div class="text-center">
              <p class="text-3xl font-bold text-primary-500">5000+</p>
              <p class="text-sm text-secondary-400">Clientes Satisfeitas</p>
            </div>
            <div class="text-center">
              <p class="text-3xl font-bold text-primary-500">50+</p>
              <p class="text-sm text-secondary-400">Tratamentos</p>
            </div>
          </div>
        </div>

        <!-- Lado Direito - Imagem -->
        <div class="relative">
          <div class="relative rounded-2xl overflow-hidden shadow-elegant-lg border-4 border-primary-500/20">
            <!-- Imagem -->
            <img src="/images/hero-image.jpg" alt="Procedimento Estético Facial" class="w-full h-full aspect-square object-cover" />
          </div>
          
          <!-- Elemento decorativo -->
          <div class="absolute -top-6 -right-6 w-32 h-32 bg-primary-500/10 rounded-full blur-3xl"></div>
          <div class="absolute -bottom-6 -left-6 w-40 h-40 bg-accent/10 rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>

    <!-- Elemento decorativo de fundo -->
    <div class="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary-500/5 to-transparent pointer-events-none"></div>
  </section>
</template>

<script setup>
import ButtonPrimary from './ButtonPrimary.vue'
import ButtonOutline from './ButtonOutline.vue'

const handleAgendarConsulta = () => {
  console.log('Agendar Consulta clicado')
}

const handleNossosServicos = () => {
  console.log('Nossos Serviços clicado')
}
</script>
