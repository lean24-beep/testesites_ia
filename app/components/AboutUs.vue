<template>
  <section class="relative py-20 px-8 bg-gradient-to-br from-elegant-cream via-elegant-white to-primary-50 overflow-hidden">
    <!-- Textura de fundo sutil -->
    <div class="absolute inset-0 opacity-5">
      <div class="absolute inset-0" style="background-image: repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(205, 165, 75, 0.1) 35px, rgba(205, 165, 75, 0.1) 70px);"></div>
    </div>
    
    <!-- Elementos decorativos -->
    <div class="absolute top-20 left-10 w-72 h-72 bg-primary-500/5 rounded-full blur-3xl"></div>
    <div class="absolute bottom-20 right-10 w-96 h-96 bg-secondary-500/5 rounded-full blur-3xl"></div>
    
    <div class="container mx-auto relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <!-- Lado Esquerdo - Texto -->
        <div class="space-y-6">
          <h2 class="text-5xl font-elegant text-elegant-graphite">
            Sobre <span class="text-primary-500">Nós</span>
          </h2>
          <p class="text-lg text-secondary-700 leading-relaxed">
            Há mais de 10 anos, nossa clínica de estética se dedica a realçar a beleza natural de cada cliente, 
            oferecendo tratamentos personalizados e resultados excepcionais.
          </p>
          <p class="text-lg text-secondary-700 leading-relaxed">
            Com uma equipe altamente qualificada e equipamentos de última geração, proporcionamos uma experiência 
            única de bem-estar e transformação. Nosso compromisso é fazer você se sentir confiante e radiante.
          </p>
          <div class="space-y-4 pt-4">
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 bg-primary-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg class="w-6 h-6 text-elegant-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 class="text-xl font-semibold text-elegant-graphite mb-1">Profissionais Certificados</h3>
                <p class="text-secondary-600">Equipe especializada e constantemente atualizada</p>
              </div>
            </div>
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 bg-primary-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg class="w-6 h-6 text-elegant-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 class="text-xl font-semibold text-elegant-graphite mb-1">Tecnologia Avançada</h3>
                <p class="text-secondary-600">Equipamentos modernos para melhores resultados</p>
              </div>
            </div>
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 bg-primary-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg class="w-6 h-6 text-elegant-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 class="text-xl font-semibold text-elegant-graphite mb-1">Atendimento Personalizado</h3>
                <p class="text-secondary-600">Cada cliente recebe cuidado exclusivo e dedicado</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Lado Direito - Imagem -->
        <div class="relative">
          <div class="relative rounded-2xl overflow-hidden shadow-elegant-lg">
            <img src="/images/fachada-clinica.jpg" alt="Fachada da Clínica" class="w-full h-full object-cover" />
          </div>
          <!-- Elemento decorativo -->
          <div class="absolute -bottom-8 -right-8 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl -z-10"></div>
        </div>
      </div>
    </div>
  </section>
</template>
