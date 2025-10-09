<template>
  <section class="relative py-20 px-4 sm:px-6 lg:px-20 bg-gradient-to-br from-blue-50 via-white to-cyan-50 overflow-hidden">
    <!-- Simple Animated Background -->
    <div class="absolute inset-0 opacity-30">
      <div class="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl animate-float"></div>
      <div class="absolute bottom-20 right-10 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl animate-float-delayed"></div>
    </div>

    <!-- Content Container -->
    <div class="relative z-10 max-w-7xl mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        <!-- Image Section with Modern Card -->
        <div 
          class="relative opacity-0 -translate-x-8"
          :class="{'animate-slide-in': isVisible}"
        >
          <div class="relative group">
            <!-- Background Accent -->
            <div class="absolute -inset-4 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
            
            <!-- Main Image Container -->
            <div class="relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-gray-200 group-hover:shadow-blue-500/20 transition-all duration-500">
              <div class="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <img
                  :src="getImage(contactBlocks.main.image)"
                  alt="Contact Office"
                  class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                <!-- Overlay Gradient -->
                <div class="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              <!-- Decorative Elements -->
              <div class="absolute -top-2 -right-2 w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full blur-xl opacity-50"></div>
              <div class="absolute -bottom-2 -left-2 w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full blur-xl opacity-50"></div>
            </div>
          </div>
        </div>

        <!-- Contact Info Section -->
        <div 
          class="opacity-0 translate-x-8"
          :class="{'animate-slide-in': isVisible}"
          style="animation-delay: 0.2s"
        >
          <!-- Badge -->
          <span class="inline-block px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-600 text-sm font-semibold mb-4">
            {{ contactBlocks.labels.title }}
          </span>

          <!-- Title -->
          <h2 class="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-4">
            {{ contactBlocks.main.title }}
          </h2>

          <!-- Description -->
          <p class="text-gray-600 text-lg mb-8" v-html="contactBlocks.main.content"></p>

          <!-- Contact Cards -->
          <div class="space-y-4">
            <!-- Operational Hours -->
            <div 
              class="group p-5 bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300"
              :style="{ animationDelay: `${0.3}s` }"
            >
              <div class="flex gap-4 items-start">
                <div class="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <img :src="getImage(contactBlocks.hours.icon)" class="w-6 h-6" alt="Hours" />
                </div>
                <div class="flex-1">
                  <p class="font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                    {{ contactBlocks.hours.title }}
                  </p>
                  <p class="text-gray-600 text-sm" v-html="contactBlocks.hours.content"></p>
                </div>
              </div>
            </div>

            <!-- Support -->
            <div 
              class="group p-5 bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300"
              :style="{ animationDelay: `${0.4}s` }"
            >
              <div class="flex gap-4 items-start">
                <div class="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <img :src="getImage(contactBlocks.support.icon)" class="w-6 h-6" alt="Support" />
                </div>
                <div class="flex-1">
                  <p class="font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                    {{ contactBlocks.support.title }}
                  </p>
                  <p class="text-gray-600 text-sm" v-html="contactBlocks.support.content"></p>
                </div>
              </div>
            </div>

            <!-- Address -->
            <div 
              class="group p-5 bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300"
              :style="{ animationDelay: `${0.5}s` }"
            >
              <div class="flex gap-4 items-start">
                <div class="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <img :src="getImage(contactBlocks.address.icon)" class="w-6 h-6" alt="Address" />
                </div>
                <div class="flex-1">
                  <p class="font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                    {{ contactBlocks.address.title }}
                  </p>
                  <p class="text-gray-600 text-sm whitespace-pre-line" v-html="contactBlocks.address.content"></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { API_ENDPOINTS } from '@/config/api'

const contactBlocks = ref({
  main: {},
  labels: {},
  hours: {},
  support: {},
  address: {}
})

const isVisible = ref(false)

function getImage(src) {
  if (!src) return ''
  return src.startsWith('http') ? src : `${API_ENDPOINTS.baseURL}${src}`
}

function parse(data) {
  if (!data) return {}
  return typeof data === 'string' ? JSON.parse(data) : data
}

onMounted(() => {
  const raw = localStorage.getItem('customPageData:Home')
  if (!raw) return console.warn('Data halaman Home tidak ditemukan di localStorage')

  try {
    const data = JSON.parse(raw)

    contactBlocks.value = {
      main: parse(data.contact_info_main),
      labels: parse(data.contact_info_badge),
      hours: parse(data.contact_info_hours),
      support: parse(data.contact_info_support),
      address: parse(data.contact_info_address)
    }
  } catch (err) {
    console.error('Gagal parsing contact blocks:', err)
  }

  // Trigger animation
  setTimeout(() => {
    isVisible.value = true
  }, 100)
})
</script>

<style scoped>
/* Float Animations */
@keyframes float {
  0%, 100% { transform: translateY(0px) translateX(0px); }
  50% { transform: translateY(-20px) translateX(10px); }
}

@keyframes float-delayed {
  0%, 100% { transform: translateY(0px) translateX(0px); }
  50% { transform: translateY(20px) translateX(-10px); }
}

.animate-float {
  animation: float 8s ease-in-out infinite;
}

.animate-float-delayed {
  animation: float-delayed 10s ease-in-out infinite;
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

.opacity-0 {
  opacity: 0;
}

.-translate-x-8 {
  --slide-from: -30px;
}

.translate-x-8 {
  --slide-from: 30px;
}
</style>