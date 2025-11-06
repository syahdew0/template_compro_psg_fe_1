<template>
  <section class="relative py-20 md:py-32 bg-gradient-to-br from-gray-900 via-blue-900/90 to-gray-900 overflow-hidden">
    <!-- Animated Background Particles -->
    <div class="absolute inset-0 overflow-hidden">
      <!-- Floating Particles -->
      <div 
        v-for="i in 30" 
        :key="`particle-${i}`"
        class="absolute w-1 h-1 bg-blue-400/30 rounded-full animate-float-particle"
        :style="{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 5}s`,
          animationDuration: `${8 + Math.random() * 12}s`
        }"
      ></div>

      <!-- Gradient Orbs -->
      <div class="absolute top-20 -left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
      <div class="absolute bottom-20 -right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse-slow" style="animation-delay: 2s"></div>
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl animate-morph"></div>

      <!-- Grid Pattern -->
      <div class="absolute inset-0 opacity-10" style="background-image: linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px); background-size: 50px 50px;"></div>
    </div>

    <!-- Content -->
    <div class="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
      <!-- Header -->
      <div 
        class="text-center mb-16 max-w-3xl mx-auto"
        ref="headerSection"
      >
        <!-- Badge -->
        <div 
          v-if="badge"
          class="inline-flex items-center gap-2 px-5 py-2 bg-blue-500/10 border border-blue-400/30 rounded-full mb-6 backdrop-blur-sm transition-all duration-700"
          :class="isVisible.badge ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
        >
          <div class="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
          <span class="text-sm font-semibold text-blue-300 uppercase tracking-wider">
            {{ badge }}
          </span>
        </div>

        <!-- Title -->
        <h2 
          v-if="title"
          class="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight transition-all duration-700 delay-100"
          :class="isVisible.title ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
        >
          {{ title }}
        </h2>

        <!-- Description -->
        <p 
          v-if="content"
          class="text-lg md:text-xl text-gray-300 leading-relaxed transition-all duration-700 delay-200"
          :class="isVisible.content ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
        >
          {{ content }}
        </p>
      </div>

      <!-- Cards Grid -->
      <div 
        v-if="items.length > 0"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        ref="cardsSection"
      >
        <div
          v-for="(item, index) in items"
          :key="index"
          class="group relative transition-all duration-700"
          :class="isVisible.cards ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
          :style="{ transitionDelay: `${300 + index * 100}ms` }"
        >
          <!-- Card Background with Glow -->
          <div class="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl opacity-0 group-hover:opacity-100 blur transition-all duration-500"></div>
          
          <!-- Card Content -->
          <div class="relative bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 h-full transition-all duration-500 group-hover:border-blue-500/50 group-hover:transform group-hover:-translate-y-2">
            
            <!-- Number Badge -->
            <div class="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg transform group-hover:rotate-12 transition-transform duration-500">
              <span class="text-white font-bold text-lg">
                {{ (index + 1).toString().padStart(2, '0') }}
              </span>
            </div>

            <!-- Icon Circle -->
            <div class="mb-6 relative inline-block">
              <div class="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-blue-400/30 group-hover:scale-110 transition-transform duration-500">
                <!-- Icon based on index -->
                <svg 
                  v-if="index === 0"
                  class="w-8 h-8 text-blue-400" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
                <svg 
                  v-else-if="index === 1"
                  class="w-8 h-8 text-blue-400" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                </svg>
                <svg 
                  v-else
                  class="w-8 h-8 text-blue-400" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
              </div>
              <!-- Pulse Ring -->
              <div class="absolute top-0 left-0 w-16 h-16 rounded-2xl border-2 border-blue-400/30 animate-ping-slow"></div>
            </div>

            <!-- Title -->
            <h3 class="text-xl md:text-2xl font-bold text-white mb-4 group-hover:text-blue-300 transition-colors duration-300">
              {{ item.title }}
            </h3>

            <!-- Description -->
            <p class="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
              {{ item.content }}
            </p>

            <!-- Hover Line -->
            <div class="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-full"></div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div 
        v-else
        class="text-center py-16"
      >
        <div class="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg class="w-10 h-10 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path>
          </svg>
        </div>
        <p class="text-gray-500 text-lg">Belum ada data pilar ditambahkan.</p>
      </div>
    </div>

    <!-- Bottom Wave Decoration -->
    <div class="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
  </section>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue'

const badge = ref('')
const title = ref('')
const content = ref('')
const items = ref([])

// Visibility state for animations
const isVisible = reactive({
  badge: false,
  title: false,
  content: false,
  cards: false
})

const headerSection = ref(null)
const cardsSection = ref(null)

// Intersection Observer
let observers = []

onMounted(() => {
  // Load data
  const raw = localStorage.getItem('customPageData:Home')
  if (!raw) return console.warn('Data customPage Home tidak ditemukan.')

  try {
    const data = JSON.parse(raw)

    // Parse badge
    try {
      const parsedBadge = typeof data.pilar_badge === 'string'
        ? JSON.parse(data.pilar_badge)
        : data.pilar_badge
      badge.value = parsedBadge?.title || ''
    } catch (e) {
      console.warn('Gagal parse pilar_badge:', e.message)
    }

    // Parse pilar utama
    try {
      const parsedPilar = typeof data.pilar === 'string'
        ? JSON.parse(data.pilar)
        : data.pilar
      title.value = parsedPilar?.title || ''
      content.value = parsedPilar?.content || ''
    } catch (e) {
      console.warn('Gagal parse pilar:', e.message)
    }

    // Parse pilar_items
    const parsedItems = []
    const pilarRaw = data.pilar_items

    if (Array.isArray(pilarRaw)) {
      for (const entry of pilarRaw) {
        try {
          const item = typeof entry === 'string' ? JSON.parse(entry) : entry
          if (item && typeof item === 'object') parsedItems.push(item)
        } catch (e) {
          console.warn('Gagal parse item pilar_items:', e.message)
        }
      }
    } else if (typeof pilarRaw === 'string') {
      try {
        const parsed = JSON.parse(pilarRaw)
        if (Array.isArray(parsed)) {
          parsedItems.push(...parsed)
        } else if (typeof parsed === 'object') {
          parsedItems.push(parsed)
        }
      } catch (e) {
        console.warn('Gagal parse string pilar_items:', e.message)
      }
    } else if (typeof pilarRaw === 'object' && pilarRaw !== null) {
      parsedItems.push(pilarRaw)
    }

    items.value = parsedItems.map((item, i) => ({
      title: item?.title || `Item ${i + 1}`,
      content: item?.content || ''
    }))

  } catch (err) {
    console.error('Error parsing localStorage customPageData:', err)
  }

  // Setup Intersection Observers
  setTimeout(() => {
    if (headerSection.value) {
      const headerObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setTimeout(() => { isVisible.badge = true }, 0)
              setTimeout(() => { isVisible.title = true }, 100)
              setTimeout(() => { isVisible.content = true }, 200)
            }
          })
        },
        { threshold: 0.2 }
      )
      headerObserver.observe(headerSection.value)
      observers.push(headerObserver)
    }

    if (cardsSection.value) {
      const cardsObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setTimeout(() => { isVisible.cards = true }, 100)
            }
          })
        },
        { threshold: 0.1 }
      )
      cardsObserver.observe(cardsSection.value)
      observers.push(cardsObserver)
    }
  }, 100)
})

onUnmounted(() => {
  observers.forEach(observer => observer.disconnect())
})
</script>

<style scoped>
@keyframes float-particle {
  0%, 100% {
    transform: translate(0, 0) scale(1);
    opacity: 0;
  }
  10% {
    opacity: 0.3;
  }
  50% {
    transform: translate(100px, -100px) scale(1.5);
    opacity: 0.5;
  }
  90% {
    opacity: 0.3;
  }
}

@keyframes pulse-slow {
  0%, 100% {
    opacity: 0.1;
    transform: scale(1);
  }
  50% {
    opacity: 0.2;
    transform: scale(1.1);
  }
}

@keyframes morph {
  0%, 100% {
    border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
    transform: translate(-50%, -50%) rotate(0deg);
  }
  50% {
    border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%;
    transform: translate(-50%, -50%) rotate(180deg);
  }
}

@keyframes ping-slow {
  0% {
    transform: scale(1);
    opacity: 0.5;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.3;
  }
  100% {
    transform: scale(1.2);
    opacity: 0;
  }
}

.animate-float-particle {
  animation: float-particle linear infinite;
}

.animate-pulse-slow {
  animation: pulse-slow 4s ease-in-out infinite;
}

.animate-morph {
  animation: morph 20s ease-in-out infinite;
}

.animate-ping-slow {
  animation: ping-slow 3s cubic-bezier(0, 0, 0.2, 1) infinite;
}
</style>