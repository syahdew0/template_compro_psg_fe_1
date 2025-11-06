<template>
  <section class="relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden -mt-16 md:-mt-20">
    <!-- Enhanced Particles Background -->
    <vue-particles
      id="tsparticles"
      :options="enhancedParticlesOptions"
      class="absolute inset-0 z-0"
    />

    <!-- Animated Geometric Shapes -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <!-- Large gradient orbs -->
      <div class="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-br from-blue-400/30 to-cyan-400/30 rounded-full blur-3xl animate-float-slow"></div>
      <div class="absolute top-1/4 -right-32 w-80 h-80 bg-gradient-to-br from-purple-400/30 to-pink-400/30 rounded-full blur-3xl animate-float-slow" style="animation-delay: 2s"></div>
      <div class="absolute -bottom-32 left-1/4 w-96 h-96 bg-gradient-to-br from-cyan-400/30 to-blue-400/30 rounded-full blur-3xl animate-float-slow" style="animation-delay: 4s"></div>
      
      <!-- Floating geometric shapes -->
      <div class="absolute top-20 right-1/4 w-16 h-16 border-4 border-blue-300/40 rotate-45 animate-spin-slow"></div>
      <div class="absolute bottom-40 left-1/3 w-12 h-12 border-4 border-purple-300/40 rounded-full animate-pulse-slow"></div>
      <div class="absolute top-1/3 right-1/3 w-20 h-20 bg-gradient-to-br from-cyan-300/20 to-blue-300/20 transform rotate-12 animate-float-random"></div>
    </div>

    <!-- Grid Pattern Overlay -->
    <div class="absolute inset-0 opacity-[0.02] z-0" style="background-image: linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px); background-size: 50px 50px;"></div>

     <div class="relative text-center pt-40 md:pt-48 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      <!-- Pre-heading Badge -->
      <div 
        class="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200/50 rounded-full mb-8 opacity-0 -translate-y-4"
        v-animate:100="'fadeInDown'"
      >
        <div class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        <span class="text-sm font-medium bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
          {{ hero.badge_text }}
        </span>
      </div>

      <!-- Main Heading with Gradient -->
      <h1 
        class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl max-w-5xl mx-auto font-black leading-[1.1] opacity-0 translate-y-8"
        v-animate:200="'fadeInUp'"
      >
        <span class="block text-gray-900">{{ getMainTitle() }}</span>
        <span class="block mt-2 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent animate-gradient-x bg-[length:200%_auto]">
          {{ getHighlightTitle() }}
        </span>
      </h1>
      
      <!-- Description with Better Typography -->
      <div 
        class="mt-8 text-lg md:text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light opacity-0 translate-y-8"
        v-html="hero.content"
        v-animate:400="'fadeInUp'"
      ></div>

      <!-- CTA Buttons with Modern Design - SUPER FIXED -->
      <div class="relative mt-12 flex flex-wrap justify-center gap-4" style="z-index: 9999;">
        <a
          v-if="hero.slider_primary_button?.link"
          :href="hero.slider_primary_button.link"
          class="relative group px-6 sm:px-8 py-4 sm:py-5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold text-base sm:text-lg rounded-2xl overflow-visible transition-all duration-500 hover:scale-105 hover:shadow-[0_20px_60px_-15px_rgba(59,130,246,0.5)] transform cursor-pointer w-auto"
          style="z-index: 9999;"
        >
          <span class="relative z-10 flex items-center gap-2 sm:gap-3 pointer-events-none whitespace-nowrap">
            {{ hero.slider_primary_button.text || 'Get Started' }}
            <svg class="w-4 h-4 sm:w-5 sm:h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
            </svg>
          </span>
          <!-- Animated shine effect -->
          <div class="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 pointer-events-none"></div>
        </a>

        <a
          v-if="hero.slider_secondary_button?.link"
          :href="hero.slider_secondary_button.link"
          class="relative group px-6 sm:px-8 py-4 sm:py-5 bg-white backdrop-blur-sm text-gray-900 font-bold text-base sm:text-lg rounded-2xl border-2 border-gray-300 overflow-visible transition-all duration-300 hover:scale-105 hover:border-blue-600 hover:shadow-xl transform cursor-pointer w-auto"
          style="z-index: 9999;"
        >
          <span class="relative z-10 flex items-center gap-2 sm:gap-3 pointer-events-none whitespace-nowrap">
            <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"></path>
            </svg>
            {{ hero.slider_secondary_button.text || 'Watch Demo' }}
          </span>
        </a>
      </div>

      <!-- Trust Badges - DYNAMIC -->
      <div class="mt-12 opacity-0 translate-y-4" v-animate:700="'fadeInUp'">
        <p class="text-sm text-gray-500 mb-4">{{ hero.trust_badge_text }}</p>
        <div class="flex flex-wrap justify-center items-center gap-8 opacity-60">
          <!-- Add your client logos here -->
        </div>
      </div>
    </div>

    <!-- Enhanced Image Section with 3D Effect -->
    <div
      v-if="hero.images?.length"
      class="relative flex justify-center items-end px-4 pb-0 opacity-0 translate-y-12 z-20"
      v-animate:800="'fadeInUp'"
    >
      <div class="relative w-full md:w-4/5 lg:w-3/4 xl:w-2/3 group perspective-1000">
        <!-- Main Image Container -->
        <div class="relative transform transition-all duration-700 group-hover:scale-[1.02] group-hover:-translate-y-2" style="transform-style: preserve-3d;">
          <img
            v-for="(img, index) in hero.images"
            :key="index"
            :src="getImage(img)"
            loading="lazy"
              class="w-full h-auto object-cover rounded-t-3xl shadow-[0_-10px_80px_-20px_rgba(59,130,246,0.4)] transition-all duration-700"
            :alt="'Company preview ' + (index + 1)"
          />
          
          <!-- Glass morphism overlay -->
          <div class="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent rounded-t-3xl"></div>
          
          <!-- Corner accents -->
          <div class="absolute top-4 right-4 w-24 h-24 border-t-4 border-r-4 border-blue-500/50 rounded-tr-3xl"></div>
          <div class="absolute top-4 left-4 w-24 h-24 border-t-4 border-l-4 border-cyan-500/50 rounded-tl-3xl"></div>
          
          <!-- Floating badge - Uptime (RIGHT) - DYNAMIC - RESPONSIVE -->
<div 
  v-if="hero.atribut_uptime"
  class="absolute -right-4 sm:-right-8 md:-right-16 lg:-right-24 xl:-right-32 top-1/4 bg-white rounded-xl lg:rounded-2xl shadow-xl lg:shadow-2xl p-2 sm:p-3 lg:p-4 transform translate-x-0 group-hover:translate-x-2 lg:group-hover:translate-x-4 transition-transform duration-500 hidden md:block"
>
  <div class="flex items-center gap-2 lg:gap-3">
    <div class="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg lg:rounded-xl flex items-center justify-center flex-shrink-0">
      <img 
        v-if="hero.atribut_uptime.icon" 
        :src="getImage(hero.atribut_uptime.icon)" 
        :alt="hero.atribut_uptime.content"
        class="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 object-contain"
      />
      <svg v-else class="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
      </svg>
    </div>
    <div class="text-left">
      <div class="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">{{ hero.atribut_uptime.title }}</div>
      <div class="text-xs sm:text-sm text-gray-600">{{ hero.atribut_uptime.content }}</div>
    </div>
  </div>
</div>

<!-- Floating badge - Faster (LEFT) - DYNAMIC - RESPONSIVE -->
<div 
  v-if="hero.atribut_faster"
  class="absolute -left-4 sm:-left-8 md:-left-16 lg:-left-24 xl:-left-32 top-1/2 bg-white rounded-xl lg:rounded-2xl shadow-xl lg:shadow-2xl p-2 sm:p-3 lg:p-4 transform -translate-x-0 group-hover:-translate-x-2 lg:group-hover:-translate-x-4 transition-transform duration-500 hidden md:block"
>
  <div class="flex items-center gap-2 lg:gap-3">
    <div class="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-lg lg:rounded-xl flex items-center justify-center flex-shrink-0">
      <img 
        v-if="hero.atribut_faster.icon" 
        :src="getImage(hero.atribut_faster.icon)" 
        :alt="hero.atribut_faster.content"
        class="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 object-contain"
      />
      <svg v-else class="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
      </svg>
    </div>
    <div class="text-left">
      <div class="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">{{ hero.atribut_faster.title }}</div>
      <div class="text-xs sm:text-sm text-gray-600">{{ hero.atribut_faster.content }}</div>
    </div>
  </div>
</div>
        </div>
        
        <!-- Enhanced multi-layer glow -->
        <div class="absolute -inset-4 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 rounded-t-3xl blur-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-500 -z-10 animate-gradient-x bg-[length:200%_auto]"></div>
        <div class="absolute -inset-2 bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 rounded-t-3xl blur-2xl opacity-10 group-hover:opacity-20 transition-opacity duration-500 -z-10 animate-gradient-x bg-[length:200%_auto]" style="animation-delay: 1s"></div>
      </div>
    </div>

  </section>
</template>

<script setup>
import { ref, watchEffect, defineProps } from 'vue'
import { API_ENDPOINTS } from '@/config/api'

const props = defineProps({
  pageData: {
    type: Object,
    default: () => ({})
  }
})

const hero = ref({
  title: '',
  content: '',
  icon: '',
  link: '',
  images: [],
  stats_bg: '',
  stats: [],
  slider_primary_button: { text: '', link: '' },
  slider_secondary_button: { text: '', link: '' },
  badge_text: '',
  trust_badge_text: '',
  atribut_faster: null,
  atribut_uptime: null
})

// Enhanced Particles Configuration
const enhancedParticlesOptions = {
  particles: {
    number: {
      value: 80,
      density: {
        enable: true,
        value_area: 1000
      }
    },
    color: {
      value: ['#3B82F6', '#06B6D4', '#8B5CF6']
    },
    shape: {
      type: ['circle', 'triangle'],
      stroke: {
        width: 0,
        color: '#000000'
      }
    },
    opacity: {
      value: 0.4,
      random: true,
      anim: {
        enable: true,
        speed: 0.5,
        opacity_min: 0.1,
        sync: false
      }
    },
    size: {
      value: 4,
      random: true,
      anim: {
        enable: true,
        speed: 2,
        size_min: 0.5,
        sync: false
      }
    },
    line_linked: {
      enable: true,
      distance: 150,
      color: '#3B82F6',
      opacity: 0.15,
      width: 1.5
    },
    move: {
      enable: true,
      speed: 1.5,
      direction: 'none',
      random: true,
      straight: false,
      out_mode: 'out',
      bounce: false,
      attract: {
        enable: true,
        rotateX: 600,
        rotateY: 1200
      }
    }
  },
  interactivity: {
    detect_on: 'canvas',
    events: {
      onhover: {
        enable: true,
        mode: 'grab'
      },
      onclick: {
        enable: true,
        mode: 'push'
      },
      resize: true
    },
    modes: {
      grab: {
        distance: 200,
        line_linked: {
          opacity: 0.3
        }
      },
      push: {
        particles_nb: 4
      }
    }
  },
  retina_detect: true
}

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

function getMainTitle() {
  const title = hero.value.title || ''
  const words = title.split(' ')
  return words.slice(0, -2).join(' ')
}

function getHighlightTitle() {
  const title = hero.value.title || ''
  const words = title.split(' ')
  return words.slice(-2).join(' ')
}

// Load data
watchEffect(() => {
  const allData = props.pageData || {}
  
  // Ambil slider_home, jika array ambil yang pertama [0]
  let sliderData = allData.slider_home
  if (Array.isArray(sliderData)) {
    sliderData = sliderData[0]
  }
  const sliderSection = parse(sliderData)
  
  const statsItems = getItemByTag('stats', allData) || []
  const statsBgItem = getItemByTag('stats_bg', allData)?.[0] || {}
  const primaryButtonItem = getItemByTag('slider_primary_button', allData)?.[0] || {}
  const secondaryButtonItem = getItemByTag('slider_secondary_button', allData)?.[0] || {}
  const badgeItem = getItemByTag('slider_home_atribut', allData)?.[0] || {}
  
  // NEW: Get trust badge and attributes
  const trustBadgeItem = getItemByTag('trust_badge_home', allData)?.[0] || {}
  const atributFasterItem = getItemByTag('atribut_faster', allData)?.[0] || {}
  const atributUptimeItem = getItemByTag('atribut_uptime', allData)?.[0] || {}

  hero.value = {
    title: sliderSection.title || 'Welcome to Our Company',
    subtitle: sliderSection.subtitle || 'Building the Future',
    badge: sliderSection.badge || 'We Grow with Passion',
    content: sliderSection.content || 'Transform your business with our innovative solutions and expert team.',
    icon: sliderSection.icon || '',
    link: sliderSection.link || '',
    images: sliderSection.images || (sliderSection.image ? [sliderSection.image] : []),
    stats_bg: statsBgItem.image || '',
    stats: statsItems.map(item => ({
      title: item.title || '',
      content: item.content || ''
    })),
    slider_primary_button: {
      text: primaryButtonItem.title || 'Get Started',
      link: primaryButtonItem.link || '#'
    },
    slider_secondary_button: {
      text: secondaryButtonItem.title || 'Learn More',
      link: secondaryButtonItem.link || '#'
    },
    badge_text: badgeItem.title || 'Trusted by 1000+ Companies',
    // NEW: Dynamic content
    trust_badge_text: trustBadgeItem.title || 'TRUSTED BY INDUSTRY LEADERS',
    atribut_faster: atributFasterItem.title ? {
      title: atributFasterItem.title,
      content: atributFasterItem.content,
      icon: atributFasterItem.icon
    } : null,
    atribut_uptime: atributUptimeItem.title ? {
      title: atributUptimeItem.title,
      content: atributUptimeItem.content,
      icon: atributUptimeItem.icon
    } : null
  }
})
</script>

<style scoped>
.perspective-1000 {
  perspective: 1000px;
}

@keyframes float-slow {
  0%, 100% {
    transform: translateY(0) translateX(0);
  }
  33% {
    transform: translateY(-20px) translateX(10px);
  }
  66% {
    transform: translateY(10px) translateX(-10px);
  }
}

@keyframes spin-slow {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes pulse-slow {
  0%, 100% {
    opacity: 0.6;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.05);
  }
}

@keyframes float-random {
  0%, 100% {
    transform: translate(0, 0) rotate(0deg);
  }
  25% {
    transform: translate(10px, -15px) rotate(5deg);
  }
  50% {
    transform: translate(-8px, -25px) rotate(-3deg);
  }
  75% {
    transform: translate(15px, -10px) rotate(4deg);
  }
}

@keyframes gradient-x {
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

.animate-float-slow {
  animation: float-slow 8s ease-in-out infinite;
}

.animate-spin-slow {
  animation: spin-slow 20s linear infinite;
}

.animate-pulse-slow {
  animation: pulse-slow 4s ease-in-out infinite;
}

.animate-float-random {
  animation: float-random 10s ease-in-out infinite;
}

.animate-gradient-x {
  animation: gradient-x 3s ease infinite;
}
</style>