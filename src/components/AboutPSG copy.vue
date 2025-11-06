<template>
  <section class="relative py-20 md:py-32 bg-gradient-to-br from-white via-blue-50/30 to-white" style="overflow: visible;">
    <!-- Background Decorations - FIXED POSITIONING -->
    <div class="absolute inset-0 -z-10 pointer-events-none">
      <!-- Blob Biru Kiri -->
      <div 
        class="absolute w-72 h-72 rounded-full blur-3xl transition-all duration-1000"
        :style="{
          top: '5rem',
          left: '-5rem',
          backgroundColor: 'rgba(191, 219, 254, 0.2)',
          opacity: backgroundVisible ? 1 : 0,
          transform: backgroundVisible ? 'translate(0, 0)' : 'translate(-20px, 20px)'
        }"
      >
        <div class="w-full h-full rounded-full animate-float-diagonal"></div>
      </div>
      
      <!-- Blob Ungu Kanan -->
      <div 
        class="absolute w-80 h-80 rounded-full blur-3xl transition-all duration-1000"
        :style="{
          bottom: '5rem',
          right: '-5rem',
          backgroundColor: 'rgba(233, 213, 255, 0.2)',
          opacity: backgroundVisible ? 1 : 0,
          transform: backgroundVisible ? 'translate(0, 0)' : 'translate(20px, -20px)',
          transitionDelay: '200ms'
        }"
      >
        <div class="w-full h-full rounded-full animate-float-diagonal" style="animation-delay: 2s;"></div>
      </div>
      
      <!-- Blob Cyan Tengah -->
      <div 
        class="absolute w-96 h-96 rounded-full blur-3xl transition-all duration-1000"
        :style="{
          top: '50%',
          left: '50%',
          backgroundColor: 'rgba(165, 243, 252, 0.1)',
          opacity: backgroundVisible ? 1 : 0,
          transform: backgroundVisible ? 'translate(-50%, -50%) scale(1)' : 'translate(-50%, -50%) scale(0.8)',
          transitionDelay: '400ms'
        }"
      >
        <div class="w-full h-full rounded-full animate-morph-blob"></div>
      </div>
    </div>

    <div class="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
      <div class="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        <!-- Left Column - Images -->
        <div class="relative order-2 lg:order-1">
          <!-- Main Image Container -->
          <div class="relative" ref="imageContainer">
            <!-- Primary Image -->
            <div 
              class="relative rounded-3xl overflow-hidden shadow-2xl transition-all duration-700"
              :class="isVisible.image ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'"
            >
              <img 
                v-if="aboutData.image"
                :src="getImage(aboutData.image)" 
                :alt="aboutData.title"
                class="w-full h-auto object-cover transform transition-transform duration-700 hover:scale-105"
              />
              
              <!-- Gradient Overlay -->
              <div class="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-transparent pointer-events-none"></div>
              
              <!-- Corner Decorations -->
              <div class="absolute top-4 left-4 w-16 h-16 border-t-4 border-l-4 border-white/60 rounded-tl-2xl"></div>
              <div class="absolute bottom-4 right-4 w-16 h-16 border-b-4 border-r-4 border-white/60 rounded-br-2xl"></div>
            </div>

            <!-- Floating Stats Card - DIPERBAIKI -->
            <div 
              class="absolute -bottom-8 -right-8 bg-white rounded-2xl shadow-2xl p-6 border border-gray-100 transition-all duration-700 delay-300"
              :class="isVisible.stats ? 'opacity-100 scale-100' : 'opacity-0 scale-90'"
            >
              <div class="flex items-center gap-4">
                <div class="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <img 
                    v-if="aboutData.experienceIcon" 
                    :src="getImage(aboutData.experienceIcon)" 
                    alt="Experience Icon" 
                    class="w-8 h-8 object-contain"
                  />
                  <svg v-else class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <div>
                  <div class="text-3xl font-bold text-gray-900">{{ aboutData.experienceValue || '18+' }}</div>
                  <div class="text-sm text-gray-600 whitespace-nowrap">{{ aboutData.experienceLabel || 'Years Experience' }}</div>
                </div>
              </div>
            </div>

            <!-- Floating Badge -->
            <div 
              v-if="aboutData.badgeTitle"
              class="absolute -top-6 -left-6 bg-gradient-to-br from-purple-500 to-pink-500 text-white px-6 py-3 rounded-2xl shadow-xl transform -rotate-3 transition-all duration-700 delay-150"
              :class="isVisible.badge ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'"
            >
              <div class="text-sm font-semibold">{{ aboutData.badgeTitle }}</div>
            </div>

            <!-- Animated rings -->
            <div class="absolute -inset-4 border-4 border-blue-200/30 rounded-3xl animate-pulse-scale"></div>
            <div class="absolute -inset-8 border-4 border-purple-200/20 rounded-3xl animate-pulse-scale" style="animation-delay: 0.5s"></div>
          </div>

          <!-- Secondary decorative elements -->
          <div class="absolute -z-10 -bottom-10 -left-10 w-64 h-64 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-full blur-2xl"></div>
        </div>

        <!-- Right Column - Content -->
        <div class="order-1 lg:order-2 space-y-6" ref="contentContainer">
          <!-- Section Label -->
          <div 
            v-if="aboutData.label"
            class="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200/50 rounded-full transition-all duration-700"
            :class="isVisible.label ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'"
          >
            <div class="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            <span class="text-sm font-semibold text-blue-600 uppercase tracking-wider">
              {{ aboutData.label }}
            </span>
          </div>

          <!-- Main Heading -->
          <h2 
            v-if="aboutData.title"
            class="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 leading-tight transition-all duration-700 delay-100"
            :class="isVisible.title ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'"
          >
            {{ aboutData.title }}
          </h2>

          <!-- Description/Content -->
          <div 
            v-if="aboutData.content"
            class="text-lg text-gray-600 leading-relaxed space-y-4 transition-all duration-700 delay-200"
            :class="isVisible.content ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'"
            v-html="aboutData.content"
          ></div>

          <!-- Vision Section -->
          <div 
            v-if="aboutData.visionTitle || aboutData.visionContent" 
            class="mt-6 transition-all duration-700 delay-300"
            :class="isVisible.vision ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'"
          >
            <h3 v-if="aboutData.visionTitle" class="text-2xl font-bold text-gray-900 mb-3">
              {{ aboutData.visionTitle }}
            </h3>
            <div 
              v-if="aboutData.visionContent"
              class="text-lg text-gray-700 italic leading-relaxed"
              v-html="aboutData.visionContent"
            ></div>
          </div>

          <!-- Features List -->
          <div 
            v-if="aboutData.features && aboutData.features.length"
            class="grid sm:grid-cols-2 gap-4 mt-8 transition-all duration-700 delay-400"
            :class="isVisible.features ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'"
          >
            <div 
              v-for="(feature, index) in aboutData.features"
              :key="index"
              class="flex items-start gap-3 group"
            >
              <div class="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <div class="flex-1">
                <h4 class="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {{ feature.title }}
                </h4>
                <p v-if="feature.description" class="text-sm text-gray-600 mt-1">
                  {{ feature.description }}
                </p>
              </div>
            </div>
          </div>

          <!-- Stats Row -->
          <div 
            v-if="aboutData.stats && aboutData.stats.length"
            class="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200 transition-all duration-700 delay-500"
            :class="isVisible.statsRow ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'"
          >
            <div 
              v-for="(stat, index) in aboutData.stats"
              :key="index"
              class="text-center group cursor-default"
            >
              <div class="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300 inline-block">
                {{ stat.value }}
              </div>
              <div class="text-sm text-gray-600 mt-1">{{ stat.label }}</div>
            </div>
          </div>

          <!-- CTA Buttons -->
          <div 
            v-if="aboutData.primaryButton || aboutData.secondaryButton"
            class="flex flex-wrap gap-4 pt-6 transition-all duration-700 delay-600"
            :class="isVisible.buttons ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'"
          >
            <a
              v-if="aboutData.primaryButton"
              :href="aboutData.primaryButton.link"
              class="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_10px_40px_-10px_rgba(59,130,246,0.5)]"
            >
              <span class="relative z-10 flex items-center gap-2">
                {{ aboutData.primaryButton.text }}
                <svg class="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                </svg>
              </span>
              <div class="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
            </a>

            <a
              v-if="aboutData.secondaryButton"
              :href="aboutData.secondaryButton.link"
              class="group px-8 py-4 bg-transparent text-gray-900 font-bold rounded-xl border-2 border-gray-300 hover:border-blue-600 hover:text-blue-600 transition-all duration-300 hover:scale-105"
            >
              <span class="flex items-center gap-2">
                {{ aboutData.secondaryButton.text }}
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom decoration -->
    <div class="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
  </section>
</template>

<script setup>
import { ref, reactive, watchEffect, defineProps, onMounted, onUnmounted } from 'vue'
import { API_ENDPOINTS } from '@/config/api'

const props = defineProps({
  pageData: {
    type: Object,
    default: () => ({})
  }
})

const aboutData = ref({
  label: '',
  title: '',
  content: '',
  image: '',
  visionTitle: '',
  visionContent: '',
  years: '18',
  badgeTitle: '',
  experienceValue: '',
  experienceLabel: '',
  experienceIcon: '',
  features: [],
  stats: [],
  primaryButton: null,
  secondaryButton: null
})

const backgroundVisible = ref(false)
const isVisible = reactive({
  image: false,
  stats: false,
  badge: false,
  label: false,
  title: false,
  content: false,
  vision: false,
  features: false,
  statsRow: false,
  buttons: false
})

const imageContainer = ref(null)
const contentContainer = ref(null)

// Intersection Observer untuk animasi
let observers = []

onMounted(() => {
  // Trigger background animation immediately
  setTimeout(() => {
    backgroundVisible.value = true
  }, 100)

  // Observer untuk gambar
  if (imageContainer.value) {
    const imageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => { isVisible.image = true }, 100)
            setTimeout(() => { isVisible.badge = true }, 250)
            setTimeout(() => { isVisible.stats = true }, 400)
          }
        })
      },
      { threshold: 0.2 }
    )
    imageObserver.observe(imageContainer.value)
    observers.push(imageObserver)
  }

  // Observer untuk konten
  if (contentContainer.value) {
    const contentObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => { isVisible.label = true }, 50)
            setTimeout(() => { isVisible.title = true }, 150)
            setTimeout(() => { isVisible.content = true }, 250)
            setTimeout(() => { isVisible.vision = true }, 350)
            setTimeout(() => { isVisible.features = true }, 450)
            setTimeout(() => { isVisible.statsRow = true }, 550)
            setTimeout(() => { isVisible.buttons = true }, 650)
          }
        })
      },
      { threshold: 0.1 }
    )
    contentObserver.observe(contentContainer.value)
    observers.push(contentObserver)
  }
})

onUnmounted(() => {
  observers.forEach(observer => observer.disconnect())
})

function parse(data) {
  if (!data) return {}
  return typeof data === 'string' ? JSON.parse(data) : data
}

function getImage(src) {
  if (!src) return '/no-image.jpg'
  return src.startsWith('http') ? src : `${API_ENDPOINTS.baseURL}${src}`
}

function getItemByTag(tag, allData) {
  const section = allData[tag]
  if (!section) return null

  const parseItem = (item) => {
    const parsed = parse(item)
    if (parsed.items) {
      return parse(parsed.items)
    }
    return parsed
  }

  return Array.isArray(section) ? section.map(parseItem) : [parseItem(section)]
}

watchEffect(() => {
  const allData = props.pageData || {}
  
  const badgeRaw = allData.badge_about
  const aboutRaw = allData.About_PSG
  const visiRaw = allData.about_visi
  const badgeImageRaw = allData.about_badge_image
  const imageAtributRaw = allData.about_image_atribut
  
  const badgeItems = parse(badgeRaw)
  const aboutItems = parse(aboutRaw)
  const visiItems = parse(visiRaw)
  const badgeImageItems = parse(badgeImageRaw)
  const imageAtributItems = parse(imageAtributRaw)
  
  const features = getItemByTag('about_features', allData) || []
  const stats = getItemByTag('about_stats', allData) || []

  aboutData.value = {
    label: badgeItems?.title || 'TENTANG PSG',
    title: aboutItems?.title || 'Mengenal PSG Group Lebih Dekat',
    content: aboutItems?.content || '',
    image: aboutItems?.image || '',
    visionTitle: visiItems?.title || 'Visi Kami',
    visionContent: visiItems?.content || '',
    years: aboutItems?.years || '18',
    badgeTitle: badgeImageItems?.title || 'Trusted Partner2',
    experienceValue: imageAtributItems?.title || '18',
    experienceLabel: imageAtributItems?.content || 'Years Experience',
    experienceIcon: imageAtributItems?.icon || '',
    features: features.map(f => ({
      title: f.title || '',
      description: f.content || ''
    })),
    stats: stats.map(s => ({
      value: s.title || '',
      label: s.content || ''
    })),
    primaryButton: aboutItems?.primary_button ? {
      text: aboutItems.primary_button.text || 'Learn More',
      link: aboutItems.primary_button.link || '#'
    } : null,
    secondaryButton: aboutItems?.secondary_button ? {
      text: aboutItems.secondary_button.text || 'Contact Us',
      link: aboutItems.secondary_button.link || '#contact'
    } : null
  }
  
  console.log('About Data Loaded:', aboutData.value)
})
</script>

<style scoped>
@keyframes float-diagonal {
  0%, 100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(30px, -30px);
  }
}

@keyframes morph-blob {
  0%, 100% {
    border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
  }
  50% {
    border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%;
  }
}

@keyframes pulse-scale {
  0%, 100% {
    transform: scale(1);
    opacity: 0.5;
  }
  50% {
    transform: scale(1.05);
    opacity: 0.3;
  }
}

.animate-float-diagonal {
  animation: float-diagonal 8s ease-in-out infinite;
}

.animate-morph-blob {
  animation: morph-blob 10s ease-in-out infinite;
}

.animate-pulse-scale {
  animation: pulse-scale 3s ease-in-out infinite;
}
</style>