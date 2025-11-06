<template>
  <section class="relative py-20 px-4 lg:px-6 overflow-hidden bg-gradient-to-br from-blue-50 via-white to-cyan-50">
    <!-- Particles Background -->
    <vue-particles
      id="tsparticles-anak"
      :options="particlesConfig"
      class="absolute inset-0 z-0"
    />

    <!-- Animated Grid Background -->
    <div class="absolute inset-0 z-0 opacity-20">
      <div class="grid-bg"></div>
    </div>

    <!-- Content Container -->
    <div class="relative z-10 max-w-7xl mx-auto">
      <!-- Header Section with Fade In -->
      <div 
        class="text-center mb-16 opacity-0 translate-y-8"
        :class="{'animate-fade-in-up': isVisible}"
      >
        <span class="inline-block px-4 py-2 bg-blue-500/10 backdrop-blur-sm border border-blue-500/30 rounded-full text-blue-600 text-sm font-semibold mb-4 animate-pulse-subtle">
          {{ badge }}
        </span>
        <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-700">
          {{ title }}
        </h2>
        <p class="text-gray-700 text-lg max-w-2xl mx-auto">{{ content }}</p>
        
        <!-- Decorative Line -->
        <div class="flex justify-center mt-6">
          <div class="w-24 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent animate-pulse"></div>
        </div>
      </div>

      <!-- Main Content Grid -->
      <div class="flex flex-col lg:flex-row gap-8 items-start">
        <!-- Desktop View: Company List - Left Side -->
        <div 
          class="hidden lg:block w-full lg:w-1/2 space-y-4 opacity-0 -translate-x-8"
          :class="{'animate-slide-in-left': isVisible}"
          style="animation-delay: 0.2s"
        >
          <div
            v-for="(perusahaan, index) in perusahaanList"
            :key="index"
            @click="selectCompany(index)"
            @mouseenter="hoveredIndex = index"
            @mouseleave="hoveredIndex = null"
            :class="[
              'group relative cursor-pointer rounded-2xl transition-all duration-500 transform',
              'backdrop-blur-md border overflow-hidden',
              selectedIndex === index 
                ? 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border-blue-500/50 scale-105 shadow-2xl shadow-blue-500/20' 
                : 'bg-white/80 border-gray-200 hover:bg-white hover:border-blue-300 hover:scale-102 shadow-md hover:shadow-xl'
            ]"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <!-- Glow Effect on Selection -->
            <div 
              v-if="selectedIndex === index"
              class="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 blur-xl animate-pulse"
            ></div>

            <!-- Card Content -->
            <div class="relative p-6 flex items-center gap-4">
              <!-- Company Logo with Hover Effect -->
              <div class="relative">
                <div 
                  class="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-3 backdrop-blur-sm border border-white/10 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3"
                  :class="{'animate-bounce-subtle': selectedIndex === index}"
                >
                  <img 
                    :src="getImage(perusahaan.image)" 
                    class="w-full h-full object-contain filter brightness-110"
                    :alt="perusahaan.title"
                  />
                </div>
                <!-- Ping Effect -->
                <div 
                  v-if="selectedIndex === index"
                  class="absolute inset-0 rounded-xl border-2 border-blue-400 animate-ping opacity-75"
                ></div>
              </div>

              <!-- Text Content -->
              <div class="flex-1">
                <h3 class="font-bold text-gray-900 text-lg mb-1 transition-colors group-hover:text-blue-600">
                  {{ perusahaan.title }}
                </h3>
                <p class="text-gray-600 text-sm line-clamp-2">
                  {{ perusahaan.content }}
                </p>
              </div>

              <!-- Arrow Icon with Animation -->
              <div class="text-gray-400 transition-all duration-300 group-hover:text-blue-600 group-hover:translate-x-2">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                </svg>
              </div>
            </div>

            <!-- Hover Gradient Border -->
            <div class="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <div class="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/0 via-blue-500/20 to-blue-500/0 animate-shimmer"></div>
            </div>
          </div>
        </div>

        <!-- Mobile View: Accordion -->
        <div 
          class="block lg:hidden w-full space-y-4 opacity-0"
          :class="{'animate-fade-in-up': isVisible}"
          style="animation-delay: 0.2s"
        >
          <div
            v-for="(perusahaan, index) in perusahaanList"
            :key="index"
            :class="[
              'group relative rounded-2xl transition-all duration-500',
              'backdrop-blur-md border overflow-hidden',
              selectedIndex === index 
                ? 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border-blue-500/50 shadow-2xl shadow-blue-500/20' 
                : 'bg-white/80 border-gray-200 shadow-md'
            ]"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <!-- Accordion Header -->
            <div 
              @click="toggleAccordion(index)"
              class="relative p-5 flex items-center gap-4 cursor-pointer"
            >
              <!-- Glow Effect on Selection -->
              <div 
                v-if="selectedIndex === index"
                class="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 blur-xl animate-pulse"
              ></div>

              <!-- Company Logo -->
              <div class="relative z-10">
                <div 
                  class="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-3 backdrop-blur-sm border border-white/10 transition-all duration-300"
                  :class="{'animate-bounce-subtle': selectedIndex === index}"
                >
                  <img 
                    :src="getImage(perusahaan.image)" 
                    class="w-full h-full object-contain filter brightness-110"
                    :alt="perusahaan.title"
                  />
                </div>
              </div>

              <!-- Text Content -->
              <div class="flex-1 relative z-10">
                <h3 class="font-bold text-gray-900 text-base mb-1">
                  {{ perusahaan.title }}
                </h3>
                <p class="text-gray-600 text-sm line-clamp-2">
                  {{ perusahaan.content }}
                </p>
              </div>

              <!-- Chevron Icon -->
              <div 
                class="relative z-10 text-gray-400 transition-all duration-300"
                :class="{
                  'rotate-180 text-blue-600': selectedIndex === index,
                  'rotate-0': selectedIndex !== index
                }"
              >
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                </svg>
              </div>
            </div>

            <!-- Accordion Content (Products) -->
            <transition
              name="accordion"
              @enter="onEnter"
              @after-enter="onAfterEnter"
              @leave="onLeave"
            >
              <div 
                v-if="selectedIndex === index"
                class="accordion-content"
              >
                <div class="px-5 pb-5 space-y-3">
                  <!-- Products Header -->
                  <div class="flex items-center gap-2 mb-3 pt-3 border-t border-gray-200">
                    <div class="w-1 h-6 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-full"></div>
                    <p class="text-sm font-semibold text-gray-700">
                      Produk {{ perusahaan.title }}
                    </p>
                  </div>

                  <!-- Products List -->
                  <transition-group 
                    name="product-list-mobile"
                    tag="div" 
                    class="space-y-3"
                  >
                    <div
                      v-for="(produk, pIndex) in getCurrentProducts(index)"
                      :key="`mobile-${index}-${pIndex}`"
                      class="group relative p-3 rounded-xl bg-white/70 backdrop-blur-sm border border-gray-200 hover:bg-white hover:border-blue-400 transition-all duration-300"
                      :style="{ animationDelay: `${pIndex * 0.05}s` }"
                    >
                      <div class="flex items-center gap-3">
                        <!-- Product Icon -->
                        <div class="relative w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-2 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                          <img 
                            :src="getImage(produk.image)" 
                            class="w-full h-full object-contain"
                            :alt="produk.title"
                          />
                        </div>

                        <!-- Product Info -->
                        <div class="flex-1 min-w-0">
                          <p class="font-semibold text-gray-900 text-sm truncate">
                            {{ produk.title }}
                          </p>
                        </div>

                        <!-- External Link Button -->
                        <a
                          :href="produk.link"
                          class="flex items-center justify-center w-9 h-9 rounded-lg bg-blue-50 border border-blue-200 text-blue-600 hover:bg-blue-500 hover:border-blue-500 hover:text-white transition-all duration-300 flex-shrink-0"
                          target="_blank"
                          rel="noopener noreferrer"
                          @click.stop
                        >
                          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                          </svg>
                        </a>
                      </div>

                      <!-- Hover Glow Line -->
                      <div class="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-blue-500 to-cyan-500 group-hover:w-full transition-all duration-500"></div>
                    </div>
                  </transition-group>

                  <!-- Empty State -->
                  <div 
                    v-if="!getCurrentProducts(index).length"
                    class="text-center py-8"
                  >
                    <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 border border-gray-200 mb-3">
                      <svg class="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/>
                      </svg>
                    </div>
                    <p class="text-gray-500 text-sm">Produk akan segera hadir</p>
                  </div>
                </div>
              </div>
            </transition>

            <!-- Hover Gradient Border -->
            <div class="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <div class="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/0 via-blue-500/20 to-blue-500/0 animate-shimmer"></div>
            </div>
          </div>
        </div>

        <!-- Desktop View: Product Display - Right Side -->
        <div 
          class="hidden lg:block w-full lg:w-1/2 lg:sticky lg:top-24 opacity-0 translate-x-8"
          :class="{'animate-slide-in-right': isVisible}"
          style="animation-delay: 0.4s"
        >
          <div class="relative rounded-2xl bg-white/90 backdrop-blur-xl border border-gray-200 p-8 shadow-2xl overflow-hidden">
            <!-- Animated Background Pattern -->
            <div class="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl animate-float"></div>
            <div class="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl animate-float-delayed"></div>

            <!-- Header -->
            <div class="relative z-10 mb-6">
              <div class="flex items-center gap-3 mb-2">
                <div class="w-1 h-8 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-full"></div>
                <h3 class="text-2xl font-bold text-gray-900">
                  Produk {{ perusahaanList[selectedIndex]?.title }}
                </h3>
              </div>
              <p class="text-gray-600 text-sm ml-6">Eksplorasi solusi kami</p>
            </div>

            <!-- Products List with Stagger Animation -->
            <transition-group 
              name="product-list"
              tag="div" 
              class="relative z-10 space-y-4"
            >
              <div
                v-for="(produk, index) in produkList"
                :key="`${selectedIndex}-${index}`"
                class="group relative p-4 rounded-xl bg-white/70 backdrop-blur-sm border border-gray-200 hover:bg-white hover:border-blue-400 transition-all duration-300 hover:scale-102 hover:shadow-lg hover:shadow-blue-500/10"
                :style="{ animationDelay: `${index * 0.1}s` }"
              >
                <div class="flex items-center gap-4">
                  <!-- Product Icon -->
                  <div class="relative w-14 h-14 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-2 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <img 
                      :src="getImage(produk.image)" 
                      class="w-full h-full object-contain"
                      :alt="produk.title"
                    />
                  </div>

                  <!-- Product Info -->
                  <div class="flex-1">
                    <p class="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {{ produk.title }}
                    </p>
                  </div>

                  <!-- External Link Button -->
                  <a
                    :href="produk.link"
                    class="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50 border border-blue-200 text-blue-600 hover:bg-blue-500 hover:border-blue-500 hover:text-white transition-all duration-300 hover:scale-110 hover:rotate-12"
                    target="_blank"
                    rel="noopener noreferrer"
                    @click.stop
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                    </svg>
                  </a>
                </div>

                <!-- Hover Glow Line -->
                <div class="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-blue-500 to-cyan-500 group-hover:w-full transition-all duration-500"></div>
              </div>
            </transition-group>

            <!-- Empty State -->
            <div 
              v-if="!produkList.length"
              class="relative z-10 text-center py-12"
            >
              <div class="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 border border-gray-200 mb-4">
                <svg class="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/>
                </svg>
              </div>
              <p class="text-gray-500">Produk akan segera hadir</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Floating Orbs Decoration -->
    <div class="absolute top-20 left-10 w-32 h-32 bg-blue-400/10 rounded-full blur-3xl animate-float"></div>
    <div class="absolute bottom-20 right-10 w-40 h-40 bg-cyan-400/10 rounded-full blur-3xl animate-float-delayed"></div>
  </section>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { API_ENDPOINTS } from '@/config/api'

const badge = ref('')
const title = ref('')
const content = ref('')
const perusahaanList = ref([])
const produkList = ref([])
const selectedIndex = ref(0)
const hoveredIndex = ref(null)
const isVisible = ref(false)
const productsCache = ref({})

// Particles Configuration
const particlesConfig = {
  fullScreen: { enable: false },
  background: { color: { value: 'transparent' } },
  fpsLimit: 120,
  particles: {
    color: { value: ['#3b82f6', '#06b6d4', '#8b5cf6'] },
    links: {
      color: '#3b82f6',
      distance: 150,
      enable: true,
      opacity: 0.2,
      width: 1
    },
    move: {
      enable: true,
      speed: 1,
      direction: 'none',
      random: true,
      straight: false,
      outModes: { default: 'bounce' }
    },
    number: {
      density: { enable: true, area: 800 },
      value: 50
    },
    opacity: {
      value: { min: 0.1, max: 0.4 },
      animation: {
        enable: true,
        speed: 1,
        minimumValue: 0.1
      }
    },
    shape: { type: ['circle', 'triangle'] },
    size: {
      value: { min: 1, max: 3 }
    }
  },
  detectRetina: true
}

function getImage(src) {
  if (!src) return '/no-image.jpg'
  return src.startsWith('http') ? src : `${API_ENDPOINTS.baseURL}${src}`
}

function parse(data) {
  if (!data) return []
  let raw = typeof data === 'string' ? JSON.parse(data) : data
  if (Array.isArray(raw)) {
    return raw.map(item => {
      if (typeof item === 'string') {
        try {
          return JSON.parse(item)
        } catch {
          return null
        }
      }
      return item
    }).filter(Boolean)
  }
  return Array.isArray(raw) ? raw : [raw]
}

function selectCompany(index) {
  selectedIndex.value = index
}

function toggleAccordion(index) {
  if (selectedIndex.value === index) {
    selectedIndex.value = null
  } else {
    selectedIndex.value = index
  }
}

function getCurrentProducts(index) {
  return productsCache.value[index] || []
}

// Accordion Animation Hooks
function onEnter(el) {
  el.style.height = '0'
  el.style.opacity = '0'
}

function onAfterEnter(el) {
  el.style.height = el.scrollHeight + 'px'
  el.style.opacity = '1'
  setTimeout(() => {
    el.style.height = 'auto'
  }, 300)
}

function onLeave(el) {
  el.style.height = el.scrollHeight + 'px'
  el.style.opacity = '1'
  setTimeout(() => {
    el.style.height = '0'
    el.style.opacity = '0'
  }, 10)
}

async function fetchData() {
  try {
    const raw = localStorage.getItem('customPageData:Home')
    if (!raw) return console.warn('Data customPage:Home tidak ditemukan di localStorage')

    const data = JSON.parse(raw)
    badge.value = parse(data.anak_perusahaan_badge)?.badge || 'Anak Perusahaan Kami'

    const titleData = typeof data.anak_perusahaan_title === 'string'
      ? JSON.parse(data.anak_perusahaan_title)
      : data.anak_perusahaan_title || {}

    title.value = titleData.title || ''
    content.value = titleData.content || ''
    perusahaanList.value = parse(data.anak_perusahaan)
    
    // Cache all products for mobile accordion
    perusahaanList.value.forEach((_, index) => {
      const tagName = `anak_perusahaan_product_${index + 1}`
      productsCache.value[index] = parse(data[tagName]) || []
    })
    
    updateProdukList(data)
  } catch (error) {
    console.error('Gagal memuat data anak perusahaan:', error)
  }
}

function updateProdukList(dataCache = null) {
  const raw = dataCache || JSON.parse(localStorage.getItem('customPageData:Home'))
  const tagName = `anak_perusahaan_product_${selectedIndex.value + 1}`
  produkList.value = parse(raw[tagName]) || []
}

watch(selectedIndex, () => {
  const raw = localStorage.getItem('customPageData:Home')
  if (raw) {
    const data = JSON.parse(raw)
    updateProdukList(data)
  }
})

onMounted(() => {
  fetchData()
  setTimeout(() => {
    isVisible.value = true
  }, 100)
})
</script>

<style scoped>
/* Grid Background Animation */
.grid-bg {
  background-image: 
    linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px);
  background-size: 50px 50px;
  animation: grid-move 20s linear infinite;
}

@keyframes grid-move {
  0% { transform: translate(0, 0); }
  100% { transform: translate(50px, 50px); }
}

/* Accordion Animations */
.accordion-content {
  overflow: hidden;
  transition: height 0.3s cubic-bezier(0.4, 0, 0.2, 1), 
              opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.accordion-enter-active,
.accordion-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Shimmer Effect */
@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

.animate-shimmer {
  animation: shimmer 2s infinite;
}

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
  animation: float 6s ease-in-out infinite;
}

.animate-float-delayed {
  animation: float-delayed 8s ease-in-out infinite;
}

/* Fade In Up Animation */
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

.animate-fade-in-up {
  animation: fadeInUp 0.8s ease-out forwards;
}

/* Slide In Animations */
@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.animate-slide-in-left {
  animation: slideInLeft 0.8s ease-out forwards;
}

.animate-slide-in-right {
  animation: slideInRight 0.8s ease-out forwards;
}

/* Bounce Subtle */
@keyframes bounce-subtle {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

.animate-bounce-subtle {
  animation: bounce-subtle 2s ease-in-out infinite;
}

/* Pulse Subtle */
@keyframes pulse-subtle {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.8; }
}

.animate-pulse-subtle {
  animation: pulse-subtle 3s ease-in-out infinite;
}

/* Scale Utilities */
.scale-102 {
  transform: scale(1.02);
}

/* Product List Transitions - Desktop */
.product-list-enter-active {
  animation: productSlideIn 0.4s ease-out;
}

.product-list-leave-active {
  animation: productSlideOut 0.3s ease-in;
}

@keyframes productSlideIn {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes productSlideOut {
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(-30px);
  }
}

/* Product List Transitions - Mobile */
.product-list-mobile-enter-active {
  animation: productFadeSlideIn 0.3s ease-out;
}

.product-list-mobile-leave-active {
  animation: productFadeSlideOut 0.2s ease-in;
}

@keyframes productFadeSlideIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes productFadeSlideOut {
  from {
    opacity: 1;
    transform: translateY(0);
  }
  to {
    opacity: 0;
    transform: translateY(-10px);
  }
}

/* Line Clamp */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>