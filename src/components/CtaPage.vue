<template>
  <section class="relative w-full max-w-full py-20 px-6 overflow-hidden">
    <!-- Background Image with Parallax Effect -->
    <div
      class="absolute inset-0 bg-cover bg-center bg-fixed transition-transform duration-700"
      :style="{ backgroundImage: `url(${getImage(image)})`, transform: `scale(${1 + scrollY * 0.0001})` }"
    ></div>
    
    <!-- Gradient Overlay -->
    <div class="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-blue-800/85 to-cyan-900/90"></div>

    <!-- Animated Patterns -->
    <div class="absolute inset-0 opacity-10">
      <div class="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl animate-float"></div>
      <div class="absolute bottom-10 right-10 w-80 h-80 bg-cyan-300 rounded-full blur-3xl animate-float-delayed"></div>
    </div>

    <!-- Grid Pattern Overlay -->
    <div class="absolute inset-0 opacity-5">
      <div class="grid-pattern"></div>
    </div>

    <!-- Content Container -->
    <div class="relative z-10 max-w-4xl mx-auto text-center">
      <!-- Badge -->
      <div 
        class="inline-block mb-6 opacity-0 translate-y-4"
        :class="{'animate-fade-in-up': isVisible}"
      >
        <span class="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm font-semibold">
          Mulai Sekarang
        </span>
      </div>

      <!-- Title with Gradient -->
      <h2 
        class="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight opacity-0 translate-y-4"
        :class="{'animate-fade-in-up': isVisible}"
        style="animation-delay: 0.1s"
      >
        <span class="inline-block bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent">
          {{ title }}
        </span>
      </h2>

      <!-- Decorative Line -->
      <div 
        class="flex justify-center mb-8 opacity-0"
        :class="{'animate-fade-in': isVisible}"
        style="animation-delay: 0.2s"
      >
        <div class="w-24 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent rounded-full"></div>
      </div>

      <!-- CTA Button with Advanced Effects -->
      <div 
        class="flex flex-col sm:flex-row gap-4 justify-center items-center opacity-0 translate-y-4"
        :class="{'animate-fade-in-up': isVisible}"
        style="animation-delay: 0.3s"
      >
        <a
          :href="link"
          class="group relative inline-flex items-center gap-3 bg-white text-blue-900 font-semibold px-8 py-4 rounded-full shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105 active:scale-95 overflow-hidden"
        >
          <!-- Button Background Animation -->
          <div class="absolute inset-0 bg-gradient-to-r from-blue-50 to-cyan-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          <!-- Button Content -->
          <span class="relative z-10">{{ content }}</span>
          
          <!-- Arrow Icon with Animation -->
          <svg 
            class="relative z-10 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
          </svg>

          <!-- Shine Effect -->
          <div class="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
        </a>

        <!-- Secondary Button (Optional) -->
        <!-- <a
          href="#contact"
          class="group relative inline-flex items-center gap-2 bg-transparent text-white font-semibold px-8 py-4 rounded-full border-2 border-white/30 backdrop-blur-sm hover:bg-white/10 hover:border-white/50 transition-all duration-300 hover:scale-105 active:scale-95"
        >
          <span>Hubungi Kami</span>
          <svg 
            class="w-5 h-5 transition-transform duration-300 group-hover:rotate-45" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
          </svg>
        </a> -->
      </div>

      <!-- Trust Indicators -->
      <div 
        class="mt-12 flex flex-wrap justify-center items-center gap-6 opacity-0"
        :class="{'animate-fade-in': isVisible}"
        style="animation-delay: 0.4s"
      >
        <div class="flex items-center gap-2 text-white/80 text-sm">
          <svg class="w-5 h-5 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
          </svg>
          <span>Gratis Konsultasi</span>
        </div>
        <div class="flex items-center gap-2 text-white/80 text-sm">
          <svg class="w-5 h-5 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
          </svg>
          <span>Respon Cepat</span>
        </div>
        <div class="flex items-center gap-2 text-white/80 text-sm">
          <svg class="w-5 h-5 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
          </svg>
          <span>Solusi Terpercaya</span>
        </div>
      </div>
    </div>

    <!-- Decorative Elements -->
    <div class="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { API_ENDPOINTS } from '@/config/api'

const title = ref('')
const content = ref('')
const image = ref('')
const link = ref('')
const isVisible = ref(false)
const scrollY = ref(0)

function getImage(src) {
  if (!src) return '/no-image.jpg'
  return src.startsWith('http') ? src : `${API_ENDPOINTS.baseURL}${src}`
}

function parse(data) {
  if (!data) return {}
  return typeof data === 'string' ? JSON.parse(data) : data
}

// Parallax scroll effect
function handleScroll() {
  scrollY.value = window.scrollY
}

onMounted(() => {
  const raw = localStorage.getItem('customPageData:Home')
  if (!raw) return console.warn('Data halaman Home tidak ditemukan')

  try {
    const data = JSON.parse(raw)
    const ctaData = parse(data.cta_section)
    if (ctaData) {
      title.value = ctaData.title || ''
      content.value = ctaData.content || 'Learn More'
      image.value = ctaData.image || ''
      link.value = ctaData.link || '#'
    }
  } catch (err) {
    console.error('Gagal parsing CTA section:', err)
  }

  // Trigger animations
  setTimeout(() => {
    isVisible.value = true
  }, 100)

  // Add scroll listener for parallax
  window.addEventListener('scroll', handleScroll)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
/* Grid Pattern */
.grid-pattern {
  background-image: 
    linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px);
  background-size: 50px 50px;
  width: 100%;
  height: 100%;
}

/* Float Animations */
@keyframes float {
  0%, 100% { 
    transform: translate(0, 0) scale(1); 
  }
  50% { 
    transform: translate(20px, -20px) scale(1.1); 
  }
}

@keyframes float-delayed {
  0%, 100% { 
    transform: translate(0, 0) scale(1); 
  }
  50% { 
    transform: translate(-20px, 20px) scale(1.1); 
  }
}

.animate-float {
  animation: float 10s ease-in-out infinite;
}

.animate-float-delayed {
  animation: float-delayed 12s ease-in-out infinite;
}

/* Fade In Animations */
@keyframes fadeIn {
  from { 
    opacity: 0; 
  }
  to { 
    opacity: 1; 
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 0.8s ease-out forwards;
}

.animate-fade-in-up {
  animation: fadeInUp 0.8s ease-out forwards;
}

/* Responsive adjustments */
@media (max-width: 640px) {
  .grid-pattern {
    background-size: 30px 30px;
  }
}
</style>