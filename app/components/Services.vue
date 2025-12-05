<template>
  <section class="py-20 px-8 bg-elegant-graphite">
    <div class="container mx-auto">
      <!-- Título da Seção -->
      <div class="text-center mb-16">
        <h2 class="text-5xl font-elegant text-primary-500 mb-4">Nossos Serviços</h2>
        <p class="text-xl text-elegant-pearl max-w-2xl mx-auto">
          Tratamentos exclusivos e personalizados para realçar sua beleza natural
        </p>
      </div>

      <!-- Grid de Serviços -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        <!-- Serviço 1 -->
        <div class="group bg-elegant-white rounded-xl overflow-hidden shadow-elegant-lg hover:shadow-gold transition-all transform hover:-translate-y-2">
          <div class="relative h-64 overflow-hidden">
            <!-- Placeholder para imagem -->
            <div class="w-full h-full bg-gradient-to-br from-secondary-700 to-elegant-graphite flex items-center justify-center">
              <svg class="w-16 h-16 text-primary-500/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <!-- Quando adicionar imagem: <img src="/images/servico-1.jpg" alt="Tratamento Facial" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" /> -->
            <div class="absolute inset-0 bg-gradient-to-t from-elegant-black/60 to-transparent"></div>
          </div>
          <div class="p-6">
            <h3 class="text-2xl font-elegant text-elegant-graphite mb-3">Tratamentos Faciais</h3>
            <p class="text-secondary-600 mb-4">
              Limpeza de pele profunda, peeling químico, hidratação intensiva e rejuvenescimento facial para uma pele radiante e saudável.
            </p>
            <ButtonOutline @click="handleVerMais('facial')">
              Ver Mais
            </ButtonOutline>
          </div>
        </div>

        <!-- Serviço 2 -->
        <div class="group bg-elegant-white rounded-xl overflow-hidden shadow-elegant-lg hover:shadow-gold transition-all transform hover:-translate-y-2">
          <div class="relative h-64 overflow-hidden">
            <div class="w-full h-full bg-gradient-to-br from-secondary-700 to-elegant-graphite flex items-center justify-center">
              <svg class="w-16 h-16 text-primary-500/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div class="absolute inset-0 bg-gradient-to-t from-elegant-black/60 to-transparent"></div>
          </div>
          <div class="p-6">
            <h3 class="text-2xl font-elegant text-elegant-graphite mb-3">Estética Corporal</h3>
            <p class="text-secondary-600 mb-4">
              Drenagem linfática, massagem modeladora, tratamentos para celulite e gordura localizada com resultados visíveis.
            </p>
            <ButtonOutline @click="handleVerMais('corporal')">
              Ver Mais
            </ButtonOutline>
          </div>
        </div>

        <!-- Serviço 3 -->
        <div class="group bg-elegant-white rounded-xl overflow-hidden shadow-elegant-lg hover:shadow-gold transition-all transform hover:-translate-y-2">
          <div class="relative h-64 overflow-hidden">
            <div class="w-full h-full bg-gradient-to-br from-secondary-700 to-elegant-graphite flex items-center justify-center">
              <svg class="w-16 h-16 text-primary-500/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div class="absolute inset-0 bg-gradient-to-t from-elegant-black/60 to-transparent"></div>
          </div>
          <div class="p-6">
            <h3 class="text-2xl font-elegant text-elegant-graphite mb-3">Depilação a Laser</h3>
            <p class="text-secondary-600 mb-4">
              Tecnologia de ponta para remoção definitiva de pelos, segura e eficaz para todos os tipos de pele.
            </p>
            <ButtonOutline @click="handleVerMais('depilacao')">
              Ver Mais
            </ButtonOutline>
          </div>
        </div>

        <!-- Serviço 4 -->
        <div class="group bg-elegant-white rounded-xl overflow-hidden shadow-elegant-lg hover:shadow-gold transition-all transform hover:-translate-y-2">
          <div class="relative h-64 overflow-hidden">
            <div class="w-full h-full bg-gradient-to-br from-secondary-700 to-elegant-graphite flex items-center justify-center">
              <svg class="w-16 h-16 text-primary-500/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div class="absolute inset-0 bg-gradient-to-t from-elegant-black/60 to-transparent"></div>
          </div>
          <div class="p-6">
            <h3 class="text-2xl font-elegant text-elegant-graphite mb-3">Harmonização Facial</h3>
            <p class="text-secondary-600 mb-4">
              Preenchimento, toxina botulínica e bioestimuladores para realçar sua beleza de forma natural e harmoniosa.
            </p>
            <ButtonOutline @click="handleVerMais('harmonizacao')">
              Ver Mais
            </ButtonOutline>
          </div>
        </div>

        <!-- Serviço 5 -->
        <div class="group bg-elegant-white rounded-xl overflow-hidden shadow-elegant-lg hover:shadow-gold transition-all transform hover:-translate-y-2">
          <div class="relative h-64 overflow-hidden">
            <div class="w-full h-full bg-gradient-to-br from-secondary-700 to-elegant-graphite flex items-center justify-center">
              <svg class="w-16 h-16 text-primary-500/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div class="absolute inset-0 bg-gradient-to-t from-elegant-black/60 to-transparent"></div>
          </div>
          <div class="p-6">
            <h3 class="text-2xl font-elegant text-elegant-graphite mb-3">Microagulhamento</h3>
            <p class="text-secondary-600 mb-4">
              Estimula a produção de colágeno, reduz cicatrizes, manchas e linhas de expressão para uma pele renovada.
            </p>
            <ButtonOutline @click="handleVerMais('microagulhamento')">
              Ver Mais
            </ButtonOutline>
          </div>
        </div>

        <!-- Serviço 6 -->
        <div class="group bg-elegant-white rounded-xl overflow-hidden shadow-elegant-lg hover:shadow-gold transition-all transform hover:-translate-y-2">
          <div class="relative h-64 overflow-hidden">
            <div class="w-full h-full bg-gradient-to-br from-secondary-700 to-elegant-graphite flex items-center justify-center">
              <svg class="w-16 h-16 text-primary-500/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div class="absolute inset-0 bg-gradient-to-t from-elegant-black/60 to-transparent"></div>
          </div>
          <div class="p-6">
            <h3 class="text-2xl font-elegant text-elegant-graphite mb-3">Tratamento Capilar</h3>
            <p class="text-secondary-600 mb-4">
              Fortalecimento, hidratação profunda e tratamentos para queda de cabelo com produtos de alta qualidade.
            </p>
            <ButtonOutline @click="handleVerMais('capilar')">
              Ver Mais
            </ButtonOutline>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import ButtonOutline from './ButtonOutline.vue'

const handleVerMais = (servico) => {
  console.log(`Ver mais sobre: ${servico}`)
}
</script>
