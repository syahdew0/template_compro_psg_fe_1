<template>
  <section class="relative min-h-screen py-20 overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950/90 to-slate-900">
    <!-- Enhanced Particles Background -->
    <vue-particles
      id="tsparticles-gallery"
      :options="particlesConfig"
      class="absolute inset-0 z-0"
    />

    <!-- Animated Mesh Background -->
    <div class="absolute inset-0 z-0 opacity-20">
      <div class="mesh-bg"></div>
    </div>

    <!-- Glowing Orbs -->
    <div class="absolute top-20 left-10 w-96 h-96 bg-blue-500/30 rounded-full blur-[120px] animate-pulse-glow"></div>
    <div class="absolute bottom-40 right-20 w-80 h-80 bg-cyan-400/25 rounded-full blur-[100px] animate-pulse-glow-delayed"></div>
    <div class="absolute top-1/2 left-1/3 w-64 h-64 bg-purple-500/20 rounded-full blur-[80px] animate-float-slow"></div>

    <!-- Content Container -->
    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header Section with Advanced Animation -->
      <div 
        class="text-center mb-20 opacity-0 translate-y-12"
        :class="{'animate-reveal': isVisible}"
      >
        <!-- Badge -->
        <div class="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-500/20 via-cyan-500/20 to-blue-500/20 backdrop-blur-xl border border-blue-400/30 rounded-full text-blue-300 text-sm font-semibold mb-6 animate-badge-slide">
          <div class="w-2 h-2 bg-blue-400 rounded-full animate-ping"></div>
          <span>Galeri Kami</span>
          <div class="w-2 h-2 bg-cyan-400 rounded-full animate-ping" style="animation-delay: 0.5s"></div>
        </div>

        <!-- Title with Gradient -->
        <h2 class="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight">
          <span class="inline-block bg-clip-text text-transparent bg-gradient-to-r from-blue-200 via-cyan-300 to-blue-200 animate-gradient-x">
            Momen & Pencapaian
          </span>
        </h2>

        <!-- Subtitle -->
        <p class="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-8">
          Dokumentasi perjalanan dan prestasi kami dalam memberikan 
          <span class="text-cyan-300 font-semibold">solusi terbaik</span> untuk setiap klien
        </p>
        
        <!-- Decorative Lines -->
        <div class="flex justify-center items-center gap-4">
          <div class="w-16 h-[2px] bg-gradient-to-r from-transparent via-blue-400 to-blue-400 animate-line-expand"></div>
          <div class="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
          <div class="w-32 h-[2px] bg-gradient-to-r from-blue-400 via-cyan-400 to-transparent animate-line-expand" style="animation-delay: 0.2s"></div>
        </div>
      </div>

      <!-- Gallery Grid with Advanced Masonry -->
      <div 
        class="opacity-0 scale-95"
        :class="{'animate-gallery-reveal': isVisible}"
      >
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <div
            v-for="(image, index) in filledGrid"
            :key="index"
            class="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 hover:border-cyan-400/50 transition-all duration-700 cursor-pointer gallery-item"
            :class="[getGridClass(index), image ? 'hover:scale-[1.02]' : '']"
            :style="{ 
              animationDelay: `${index * 0.08}s`,
              aspectRatio: getAspectRatio(index)
            }"
            @click="image && openLightbox(index)"
          >
            <!-- Image Container -->
            <div class="relative w-full h-full overflow-hidden">
              <img
                v-if="image"
                :src="getImage(image)"
                alt="Gallery Image"
                class="object-cover w-full h-full transition-all duration-1000 group-hover:scale-125 group-hover:rotate-3"
                loading="lazy"
              />
              
              <!-- Placeholder -->
              <div v-else class="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-800/50 to-gray-900/50">
                <div class="text-center opacity-40">
                  <svg class="w-16 h-16 text-gray-600 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                  </svg>
                  <span class="text-xs text-gray-500">No Image</span>
                </div>
              </div>

              <!-- Overlay with Enhanced Gradient -->
              <div v-if="image" class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700">
                <div class="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                  <div class="flex items-end justify-between">
                    <div class="text-white flex-1">
                      <p class="text-base font-bold mb-1.5 text-cyan-300">Image {{ index + 1 }}</p>
                      <p class="text-xs text-gray-300 flex items-center gap-2">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                        </svg>
                        Klik untuk memperbesar
                      </p>
                    </div>
                    <div class="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 group-hover:scale-110 group-hover:rotate-90 transition-all duration-700">
                      <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Corner Accents with Animation -->
              <div v-if="image" class="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-cyan-400/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div v-if="image" class="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-blue-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            </div>

            <!-- Shine Effect -->
            <div v-if="image" class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
              <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1500 ease-out"></div>
            </div>

            <!-- Animated Border -->
            <div v-if="image" class="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
              <div class="absolute inset-0 rounded-3xl border-2 border-cyan-400/60 animate-border-glow"></div>
            </div>
          </div>
        </div>
      </div>



      <!-- Load More Button -->
      <div 
        v-if="hasMoreImages"
        class="text-center mt-16 opacity-0 translate-y-8"
        :class="{'animate-fade-in-up': isVisible}"
        style="animation-delay: 1s"
      >
        <button
          @click="loadMore"
          class="group relative px-10 py-4 bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 text-white font-bold rounded-full overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/50 hover:scale-105 active:scale-95 bg-[length:200%_100%] hover:bg-right"
        >
          <span class="relative z-10 flex items-center gap-3">
            Muat Lebih Banyak
            <svg class="w-5 h-5 transition-transform group-hover:translate-y-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
            </svg>
          </span>
          
          <!-- Animated background -->
          <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          
          <!-- Glow effect -->
          <div class="absolute inset-0 rounded-full bg-cyan-400/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </button>
      </div>
    </div>

    <!-- Enhanced Lightbox Modal -->
    <transition
      enter-active-class="transition-all duration-500"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition-all duration-300"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-if="lightboxOpen"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-2xl p-4"
        @click="closeLightbox"
      >
        <!-- Close Button -->
        <button
          @click="closeLightbox"
          class="absolute top-6 right-6 w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-red-500/30 hover:border-red-400/50 transition-all duration-300 hover:scale-110 hover:rotate-90 z-10 group"
        >
          <svg class="w-7 h-7 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>

        <!-- Image Counter -->
        <div class="absolute top-6 left-6 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-bold z-10">
          <span class="text-cyan-400">{{ currentImageIndex + 1 }}</span> 
          <span class="text-gray-400 mx-1">/</span> 
          <span class="text-gray-300">{{ filledGrid.filter(img => img).length }}</span>
        </div>

        <!-- Navigation Buttons -->
        <button
          v-if="currentImageIndex > 0"
          @click.stop="prevImage"
          class="absolute left-6 w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-blue-500/30 hover:border-blue-400/50 transition-all duration-300 hover:scale-110 hover:-translate-x-2 z-10"
        >
          <svg class="w-7 h-7 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
          </svg>
        </button>

        <button
          v-if="currentImageIndex < filledGrid.filter(img => img).length - 1"
          @click.stop="nextImage"
          class="absolute right-6 w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-blue-500/30 hover:border-blue-400/50 transition-all duration-300 hover:scale-110 hover:translate-x-2 z-10"
        >
          <svg class="w-7 h-7 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
          </svg>
        </button>

        <!-- Main Image with Enhanced Animation -->
        <div 
          class="relative flex items-center justify-center animate-lightbox-zoom"
          @click.stop
        >
          <img
            :src="getImage(filledGrid[currentImageIndex])"
            alt="Lightbox Image"
            class="max-w-[90vw] max-h-[85vh] w-auto h-auto object-contain rounded-2xl shadow-2xl shadow-cyan-500/30"
          />
          
          <!-- Image glow -->
          <div class="absolute -inset-8 rounded-3xl bg-gradient-to-r from-blue-500/30 via-cyan-500/30 to-blue-500/30 blur-3xl -z-10"></div>
        </div>
      </div>
    </transition>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { API_ENDPOINTS } from '@/config/api'

const filledGrid = ref([])
const isVisible = ref(false)
const hasMoreImages = ref(false)
const lightboxOpen = ref(false)
const currentImageIndex = ref(0)

// Enhanced Particles Configuration
const particlesConfig = {
  fullScreen: { enable: false },
  background: { color: { value: 'transparent' } },
  fpsLimit: 120,
  particles: {
    color: { 
      value: ['#3b82f6', '#06b6d4', '#8b5cf6', '#0ea5e9'] 
    },
    links: {
      color: '#3b82f6',
      distance: 150,
      enable: true,
      opacity: 0.2,
      width: 1.5,
      triangles: {
        enable: true,
        opacity: 0.05
      }
    },
    move: {
      enable: true,
      speed: 1,
      direction: 'none',
      random: true,
      straight: false,
      outModes: { default: 'bounce' },
      attract: {
        enable: true,
        rotateX: 600,
        rotateY: 1200
      }
    },
    number: {
      density: { enable: true, area: 800 },
      value: 50
    },
    opacity: {
      value: { min: 0.1, max: 0.4 },
      animation: {
        enable: true,
        speed: 1.5,
        minimumValue: 0.1
      }
    },
    shape: { 
      type: ['circle', 'triangle', 'polygon'],
      polygon: {
        sides: 6
      }
    },
    size: {
      value: { min: 1, max: 4 },
      animation: {
        enable: true,
        speed: 2,
        minimumValue: 1
      }
    }
  },
  detectRetina: true,
  interactivity: {
    events: {
      onHover: {
        enable: true,
        mode: 'grab'
      }
    },
    modes: {
      grab: {
        distance: 200,
        links: {
          opacity: 0.5
        }
      }
    }
  }
}

function getImage(image) {
  if (!image) return '/no-image.jpg'
  return image.startsWith('http') ? image : `${API_ENDPOINTS.baseURL}${image}`
}

function getGridClass(index) {
  const patterns = [
    'md:col-span-1 md:row-span-1',
    'md:col-span-1 md:row-span-1',
    'md:col-span-2 md:row-span-1',
    'md:col-span-1 md:row-span-1',
    'md:col-span-1 md:row-span-2',
    'md:col-span-1 md:row-span-1',
    'md:col-span-1 md:row-span-1',
    'md:col-span-1 md:row-span-1',
  ]
  return patterns[index % patterns.length] || 'md:col-span-1 md:row-span-1'
}

function getAspectRatio(index) {
  const ratios = ['1/1', '1/1', '2/1', '1/1', '1/2', '1/1', '1/1', '1/1']
  return ratios[index % ratios.length]
}

function openLightbox(index) {
  const validImages = filledGrid.value.filter(img => img)
  if (validImages[index]) {
    currentImageIndex.value = index
    lightboxOpen.value = true
    document.body.style.overflow = 'hidden'
  }
}

function closeLightbox() {
  lightboxOpen.value = false
  document.body.style.overflow = ''
}

function nextImage() {
  const validImages = filledGrid.value.filter(img => img)
  if (currentImageIndex.value < validImages.length - 1) {
    currentImageIndex.value++
  }
}

function prevImage() {
  if (currentImageIndex.value > 0) {
    currentImageIndex.value--
  }
}

function loadMore() {
  console.log('Load more images')
}

onMounted(() => {
  const rawStorage = localStorage.getItem('customPageData:Home')
  if (!rawStorage) return console.warn('Data Home tidak ditemukan di localStorage')

  try {
    const data = JSON.parse(rawStorage)
    const raw = data.gallery_grid
    const parsedList = []

    if (Array.isArray(raw)) {
      for (const item of raw) {
        try {
          const parsed = typeof item === 'string' ? JSON.parse(item) : item
          if (parsed?.image) parsedList.push(parsed.image)
        } catch (e) {
          console.warn('Gagal parse item gallery_grid (array):', e.message)
        }
      }
    } else if (typeof raw === 'string') {
      try {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) {
          for (const item of parsed) {
            if (typeof item === 'string') {
              try {
                const sub = JSON.parse(item)
                if (sub?.image) parsedList.push(sub.image)
              } catch {
                parsedList.push(item)
              }
            } else if (item?.image) {
              parsedList.push(item.image)
            }
          }
        } else if (parsed?.image) {
          parsedList.push(parsed.image)
        }
      } catch (e) {
        console.warn('Gagal parse string gallery_grid:', e.message)
      }
    } else if (typeof raw === 'object' && raw !== null) {
      if (raw?.image) parsedList.push(raw.image)
    }

    const totalSlots = 12
    filledGrid.value = parsedList.slice(0, 12)
    
    while (filledGrid.value.length < totalSlots) {
      filledGrid.value.push(null)
    }

    hasMoreImages.value = parsedList.length > 12

    console.log('filledGrid:', filledGrid.value)
  } catch (err) {
    console.error('Error parsing gallery_grid from localStorage:', err)
  }

  setTimeout(() => {
    isVisible.value = true
  }, 100)

  const handleKeydown = (e) => {
    if (!lightboxOpen.value) return
    
    if (e.key === 'Escape') closeLightbox()
    if (e.key === 'ArrowRight') nextImage()
    if (e.key === 'ArrowLeft') prevImage()
  }

  window.addEventListener('keydown', handleKeydown)

  return () => {
    window.removeEventListener('keydown', handleKeydown)
  }
})
</script>

<style scoped>
/* Mesh Background */
.mesh-bg {
  background-image: 
    linear-gradient(rgba(59, 130, 246, 0.15) 1.5px, transparent 1.5px),
    linear-gradient(90deg, rgba(59, 130, 246, 0.15) 1.5px, transparent 1.5px);
  background-size: 60px 60px;
  animation: mesh-move 30s linear infinite;
}

@keyframes mesh-move {
  0% { transform: translate(0, 0) rotate(0deg); }
  100% { transform: translate(60px, 60px) rotate(2deg); }
}

/* Gradient Animation */
@keyframes gradient-x {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

.animate-gradient-x {
  background-size: 200% auto;
  animation: gradient-x 8s ease infinite;
}

/* Badge Slide */
@keyframes badge-slide {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-badge-slide {
  animation: badge-slide 0.6s ease-out;
}

/* Line Expand */
@keyframes line-expand {
  from {
    width: 0;
    opacity: 0;
  }
  to {
    width: 100%;
    opacity: 1;
  }
}

.animate-line-expand {
  animation: line-expand 1s ease-out forwards;
}

/* Reveal Animation */
@keyframes reveal {
  from {
    opacity: 0;
    transform: translateY(50px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-reveal {
  animation: reveal 0.8s ease-out forwards;
}

/* Gallery Reveal */
@keyframes gallery-reveal {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.animate-gallery-reveal {
  animation: gallery-reveal 1s ease-out forwards;
}

/* Gallery Item Animation */
.gallery-item {
  animation: gallery-item-in 0.6s ease-out backwards;
}

@keyframes gallery-item-in {
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* Border Glow */
@keyframes border-glow {
  0%, 100% { opacity: 0.6; }
  50% { opacity: 1; }
}

.animate-border-glow {
  animation: border-glow 2s ease-in-out infinite;
}

/* Pulse Glow */
@keyframes pulse-glow {
  0%, 100% { 
    opacity: 0.3;
    transform: scale(1);
  }
  50% { 
    opacity: 0.5;
    transform: scale(1.1);
  }
}

.animate-pulse-glow {
  animation: pulse-glow 8s ease-in-out infinite;
}

.animate-pulse-glow-delayed {
  animation: pulse-glow 10s ease-in-out infinite;
  animation-delay: 2s;
}

/* Float Slow */
@keyframes float-slow {
  0%, 100% { 
    transform: translate(0, 0) scale(1);
  }
  50% { 
    transform: translate(30px, -30px) scale(1.1);
  }
}

.animate-float-slow {
  animation: float-slow 15s ease-in-out infinite;
}

/* Lightbox Zoom */
@keyframes lightbox-zoom {
  from {
    opacity: 0;
    transform: scale(0.85);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.animate-lightbox-zoom {
  animation: lightbox-zoom 0.4s ease-out;
}

/* Fade In Up */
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
</style>