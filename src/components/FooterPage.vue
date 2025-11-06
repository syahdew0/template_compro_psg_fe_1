<template>
  <footer id="footer" class="relative bg-gradient-to-br from-blue-50 via-white to-cyan-50 text-gray-800 pt-12 md:pt-16 pb-6 px-4 md:px-6 overflow-hidden">
    <!-- Background Decorations -->
    <div class="absolute inset-0 opacity-20">
      <div class="absolute top-10 left-10 w-40 h-40 md:w-64 md:h-64 bg-blue-400/20 rounded-full blur-3xl animate-float"></div>
      <div class="absolute bottom-10 right-10 w-48 h-48 md:w-80 md:h-80 bg-cyan-400/20 rounded-full blur-3xl animate-float-delayed"></div>
    </div>

    <!-- Top Decorative Line -->
    <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>

    <!-- Content Container -->
    <div class="relative z-10 max-w-7xl mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        
        <!-- Left: Logo, Title, Content, Social Media -->
        <div 
          class="flex flex-col md:flex-row items-start gap-4 md:gap-6 opacity-0 -translate-x-8"
          :class="{'animate-slide-in': isVisible}"
        >
          <!-- Logo with Animation -->
          <div 
            v-if="footerBlocks.main.image"
            class="group relative flex-shrink-0"
          >
            <div class="absolute -inset-2 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl blur-lg group-hover:blur-xl transition-all duration-500"></div>
            <div class="relative bg-white/80 backdrop-blur-sm p-2 md:p-3 rounded-2xl shadow-lg border border-gray-200 group-hover:scale-105 transition-transform duration-300">
              <img
                :src="getImage(footerBlocks.main.image)"
                alt="logo"
                class="h-10 md:h-12 w-auto"
              />
            </div>
          </div>

          <!-- Content Section -->
          <div class="flex flex-col flex-1 w-full">
            <h2 class="font-bold text-xl md:text-2xl bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
              {{ footerBlocks.main.title }}
            </h2>
            <p class="text-blue-700 text-sm mb-5 md:mb-6 leading-relaxed">
              {{ footerBlocks.main.content }}
            </p>

            <!-- Social Media Icons -->
            <div v-if="footerBlocks.sosmed.length" class="mb-5 md:mb-6">
              <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Follow Us</p>
              <div class="flex flex-wrap gap-2 md:gap-3">
                <a
                  v-for="(item, index) in footerBlocks.sosmed"
                  :key="index"
                  :href="item.link"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="group relative w-10 h-10 bg-white rounded-xl shadow-md hover:shadow-lg border border-gray-200 hover:border-blue-300 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                >
                  <!-- Icon Background Glow -->
                  <div class="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <img 
                    :src="getImage(item.icon)" 
                    alt="social-icon" 
                    class="relative z-10 w-5 h-5 object-contain transition-transform duration-300 group-hover:rotate-12" 
                  />
                </a>
              </div>
            </div>

            <!-- Operating Hours -->
            <div 
              v-if="footerBlocks.hours.title"
              class="flex items-start md:inline-flex gap-2 md:gap-3 px-3 md:px-4 py-2.5 md:py-2 bg-white/70 backdrop-blur-sm rounded-xl border border-gray-200 shadow-sm w-full md:w-auto"
            >
              <!-- Icon -->
              <div class="flex-shrink-0 mt-0.5">
                <img 
                  v-if="footerBlocks.hours.icon"
                  :src="getImage(footerBlocks.hours.icon)"
                  alt="hours-icon"
                  class="w-5 h-5 md:w-6 md:h-6 object-contain"
                />
                <svg 
                  v-else
                  class="w-4 h-4 text-blue-600" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              
              <!-- Text Content -->
              <div class="flex-1 min-w-0">
                <p class="text-xs md:text-sm text-gray-700 break-words">
                  <span class="font-semibold block md:inline">{{ footerBlocks.hours.title }}:</span>
                  <span class="block md:inline md:ml-1" v-html="footerBlocks.hours.content"></span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Contact Info -->
        <div 
          v-if="footerBlocks.info.length"
          class="space-y-3 md:space-y-4 opacity-0 translate-x-8"
          :class="{'animate-slide-in': isVisible}"
          style="animation-delay: 0.2s"
        >
          <h3 class="text-base md:text-lg font-bold text-gray-800 mb-4 md:mb-6 flex items-center gap-2">
            <div class="w-1 h-5 md:h-6 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-full"></div>
            Hubungi Kami
          </h3>
          
          <div
  v-for="(item, index) in footerBlocks.info"
  :key="index"
  class="group flex items-center gap-3 md:gap-4 p-3 md:p-4 bg-white/70 backdrop-blur-sm rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 hover:scale-102"
>
  <!-- Icon Container -->
  <div 
    v-if="item.icon"
    class="flex-shrink-0 w-9 h-9 md:w-10 md:h-10 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
  >
    <img
      :src="getImage(item.icon)"
      alt="icon"
      class="w-4 h-4 md:w-5 md:h-5 object-contain"
    />
  </div>
  
  <!-- Content -->
  <div class="flex-1 min-w-0 flex items-center">
    <a
      v-if="item.link"
      :href="item.link"
      class="text-xs md:text-sm text-gray-700 hover:text-blue-600 transition-colors duration-300 break-words font-medium"
      target="_blank"
      rel="noopener noreferrer"
    >
      {{ item.content || item.link }}
      <svg class="inline-block w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
      </svg>
    </a>
    <p v-else class="text-xs md:text-sm text-gray-700 break-words">
      {{ item.title || item.content }}
    </p>
  </div>
</div>
        </div>
      </div>

      <!-- Divider with Animation -->
      <div class="relative my-8 md:my-10">
        <div class="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
        <div class="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 bg-gradient-to-r from-blue-50 to-cyan-50">
          <div class="w-8 md:w-12 h-px bg-gradient-to-r from-blue-500 to-cyan-500"></div>
        </div>
      </div>

      <!-- Footer Bottom -->
      <div 
        class="text-center opacity-0 translate-y-4"
        :class="{'animate-fade-in-up': isVisible}"
        style="animation-delay: 0.4s"
      >
        <p class="text-xs md:text-sm text-gray-600 flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2">
          <svg class="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" clip-rule="evenodd"/>
          </svg>
          <span class="text-center">{{ footerBlocks.bottom.title || footerBlocks.main.title }}</span>
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { API_ENDPOINTS } from '@/config/api'

const footerBlocks = ref({
  main: {},
  info: [],
  sosmed: [],
  bottom: {},
  hours: {}
})

const isVisible = ref(false)

function getImage(src) {
  if (!src) return '/no-image.jpg'
  return src.startsWith('http') ? src : `${API_ENDPOINTS.baseURL}${src}`
}

function parse(data) {
  if (!data) return []
  const raw = typeof data === 'string' ? JSON.parse(data) : data
  return Array.isArray(raw)
    ? raw.map(item => (typeof item === 'string' ? JSON.parse(item) : item))
    : [raw]
}

onMounted(() => {
  try {
    const raw = localStorage.getItem('customPageData:Home')
    if (!raw) return console.warn('customPageData:Home tidak ditemukan')

    const data = JSON.parse(raw)

    footerBlocks.value.main = parse(data.footer)[0] || {}
    footerBlocks.value.info = parse(data.footer_info)
    footerBlocks.value.sosmed = parse(data.footer_social)
    footerBlocks.value.bottom = parse(data.footer_bottom)[0] || {}
    footerBlocks.value.hours = parse(data.footer_info_hours)[0] || {}

  } catch (err) {
    console.error('Gagal parse footer data:', err)
  }

  // Trigger animations
  setTimeout(() => {
    isVisible.value = true
  }, 100)
})
</script>

<style scoped>
/* Float Animations */
@keyframes float {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(10px, -20px); }
}

@keyframes float-delayed {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(-10px, 20px); }
}

.animate-float {
  animation: float 10s ease-in-out infinite;
}

.animate-float-delayed {
  animation: float-delayed 12s ease-in-out infinite;
}

/* Slide In Animation */
@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(var(--slide-from, -30px));
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.animate-slide-in {
  animation: slideIn 0.8s ease-out forwards;
}

.-translate-x-8 {
  --slide-from: -30px;
}

.translate-x-8 {
  --slide-from: 30px;
}

/* Fade In Up Animation */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fadeInUp 0.8s ease-out forwards;
}

/* Scale Utility */
.scale-102 {
  transform: scale(1.02);
}
</style>