<template>
  <div class="w-full min-h-screen">
    
    <template v-if="isReady">
      <!-- Hero Section - NO CONTAINER untuk full width -->
      <section class="opacity-0 translate-y-12 transition-all duration-1000 ease-smooth" :class="{'opacity-100 translate-y-0': revealed.section1}" ref="section1">
        <KeunggulanPage :pageData="PageManagementData" />
      </section>

      <!-- About PSG Section - NO CONTAINER -->
      <section id="AboutPSG" class="opacity-0 translate-y-12 transition-all duration-1000 ease-smooth" :class="{'opacity-100 translate-y-0': revealed.section2}" ref="section2">
        <AboutPSG :pageData="PageManagementData" />
      </section>
      
      <!-- Struktur Organisasi Section -->
      <section v-if="false" id="Struktur Organisasi" class="opacity-0 translate-y-12 transition-all duration-1000 ease-smooth" :class="{'opacity-100 translate-y-0': revealed.section3}" ref="section3">
          <struktur-organisasi :pageData="PageManagementData" />
      </section>

      <!-- Our Clients Section -->
      <section v-if="false" id="OurClients" class="opacity-0 scale-95 transition-all duration-1000 ease-smooth" :class="{'opacity-100 translate-y-0': revealed.section4}" ref="section4">
          <OurClients :pageData="PageManagementData" />
      </section>

      <!-- Pilar PSG Section -->
      <section id="PilarPSG" class="opacity-0 translate-y-12 transition-all duration-1000 ease-smooth" :class="{'opacity-100 translate-y-0': revealed.section5}" ref="section5">
        
          <PilarPSG :pageData="PageManagementData" />
        
      </section>

      <!-- Anak Perusahaan Section -->
      <section id="AnakPerusahaan" class="opacity-0 translate-y-12 transition-all duration-1000 ease-smooth" :class="{'opacity-100 translate-y-0': revealed.section6}" ref="section6">
          <AnakPerusahaan :pageData="PageManagementData" />
      </section>

      <!-- Gallery Section -->
      <section id="GalerryPage" class="opacity-0 translate-y-12 transition-all duration-1000 ease-smooth" :class="{'opacity-100 translate-y-0': revealed.section7}" ref="section7">
          <GalerryPage :pageData="PageManagementData" />

      </section>

      <!-- Contact Section -->
      <section v-if="false" id="contactpage" class="opacity-0 translate-y-12 transition-all duration-1000 ease-smooth" :class="{'opacity-100 translate-y-0': revealed.section8}" ref="section8">
        
          <contact-page :pageData="PageManagementData" />
     
      </section>

      <!-- CTA Section -->
      <section id="CtaPage" class="opacity-0 translate-y-12 transition-all duration-1000 ease-smooth" :class="{'opacity-100 translate-y-0': revealed.section9}" ref="section9">
        
          <CtaPage :pageData="PageManagementData" />

      </section>

      <!-- Scroll to Top Button -->
      <transition
        enter-active-class="transition-all duration-300"
        enter-from-class="opacity-0 scale-0 translate-y-4"
        enter-to-class="opacity-100 scale-100 translate-y-0"
        leave-active-class="transition-all duration-300"
        leave-from-class="opacity-100 scale-100 translate-y-0"
        leave-to-class="opacity-0 scale-0 translate-y-4"
      >
        <button
          v-show="showScrollTop"
          @click="scrollToTop"
          class="fixed bottom-8 right-8 z-50 w-14 h-14 bg-gradient-to-r from-primary-500 to-accent-light text-white rounded-full shadow-2xl hover:shadow-glow-lg transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 flex items-center justify-center group active:scale-95"
          aria-label="Scroll to top"
        >
          <i class="fas fa-arrow-up text-xl transform group-hover:-translate-y-1 transition-transform duration-300"></i>
          
          <!-- Animated ring -->
          <span class="absolute inset-0 rounded-full border-2 border-white/30 animate-ping-slow"></span>
        </button>
      </transition>
    </template>

    <!-- Loading State -->
    <template v-else>
      <div class="min-h-screen flex items-center justify-center">
        <div class="text-center">
          <!-- Spinner -->
          <div class="relative w-20 h-20 mx-auto mb-6">
            <div class="absolute inset-0 border-4 border-primary-200 rounded-full"></div>
            <div class="absolute inset-0 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
            <div class="absolute inset-2 border-4 border-accent-light border-t-transparent rounded-full animate-spin [animation-duration:1.5s] [animation-direction:reverse]"></div>
          </div>
          
          <!-- Loading Text -->
          <p class="text-gray-600 font-medium text-lg animate-pulse">Loading...</p>
          
          <!-- Loading Dots -->
          <div class="flex justify-center gap-2 mt-4">
            <div class="w-2 h-2 bg-primary-500 rounded-full animate-bounce [animation-delay:0ms]"></div>
            <div class="w-2 h-2 bg-primary-500 rounded-full animate-bounce [animation-delay:150ms]"></div>
            <div class="w-2 h-2 bg-primary-500 rounded-full animate-bounce [animation-delay:300ms]"></div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { onMounted, ref, nextTick, onBeforeUnmount } from 'vue'
import axios from 'axios'
import { API_ENDPOINTS } from '@/config/api'

// Import komponen halaman
import KeunggulanPage from '@/components/SliderHome.vue'
import AboutPSG from '@/components/AboutPSG.vue'
import strukturOrganisasi from '@/components/StrukturOrganisasi.vue'
import OurClients from '@/components/OurClients.vue'
import PilarPSG from '@/components/PilarPSG.vue'
import AnakPerusahaan from '@/components/AnakPerusahaan.vue'
import contactPage from '@/components/ContactInfo.vue'
import CtaPage from '@/components/CtaPage.vue'
import GalerryPage from '@/components/GalerryPage.vue'

// State
const PageManagementData = ref({})
const isReady = ref(false)
const showScrollTop = ref(false)

// Section refs
const section1 = ref(null)
const section2 = ref(null)
const section3 = ref(null)
const section4 = ref(null)
const section5 = ref(null)
const section6 = ref(null)
const section7 = ref(null)
const section8 = ref(null)
const section9 = ref(null)

// Revealed state for each section
const revealed = ref({
  section1: false,
  section2: false,
  section3: false,
  section4: false,
  section5: false,
  section6: false,
  section7: false,
  section8: false,
  section9: false,
})

// Intersection Observer for scroll animations
const observeElements = () => {
  const options = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  }

  const callback = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Find which section this is
        const sectionKeys = Object.keys(revealed.value)
        const sectionIndex = sectionKeys.findIndex(key => {
          const sectionRef = {
            section1: section1.value,
            section2: section2.value,
            section3: section3.value,
            section4: section4.value,
            section5: section5.value,
            section6: section6.value,
            section7: section7.value,
            section8: section8.value,
            section9: section9.value,
          }[key]
          return sectionRef === entry.target
        })
        
        if (sectionIndex !== -1) {
          revealed.value[sectionKeys[sectionIndex]] = true
        }
      }
    })
  }

  const observer = new IntersectionObserver(callback, options)

  // Observe all sections
  const sections = [
    section1.value,
    section2.value,
    section3.value,
    section4.value,
    section5.value,
    section6.value,
    section7.value,
    section8.value,
    section9.value,
  ]

  sections.forEach(section => {
    if (section) observer.observe(section)
  })

  return observer
}

// Scroll handlers
const handleScroll = () => {
  showScrollTop.value = window.scrollY > 500
}

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

// Lifecycle
let scrollObserver = null

onMounted(async () => {
  // Load from localStorage first
  const localData = localStorage.getItem('customPageData:Home')
  if (localData) {
    PageManagementData.value = JSON.parse(localData)
  }

  try {
    // Fetch latest from API
    const res = await axios.get(`${API_ENDPOINTS.customPages}?isFrontend=true&page=Home`)
    const dataByTag = res.data?.data || {}
    PageManagementData.value = dataByTag
    localStorage.setItem('customPageData:Home', JSON.stringify(dataByTag))
  } catch (err) {
    console.error('Gagal fetch data halaman:', err.response?.data || err.message)
  } finally {
    isReady.value = true

    // Setup scroll animations
    nextTick(() => {
      scrollObserver = observeElements()

      // Handle scroll target
      const target = localStorage.getItem('scrollTarget')
      if (target) {
        setTimeout(() => {
          const el = document.getElementById(target)
          if (el) {
            const offset = 80
            const elementPosition = el.getBoundingClientRect().top
            const offsetPosition = elementPosition + window.pageYOffset - offset

            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
            })
            localStorage.removeItem('scrollTarget')
          }
        }, 300)
      }
    })
  }

  // Add scroll listener
  window.addEventListener('scroll', handleScroll)

  console.log('📊 DATA PageManagementData:', PageManagementData.value)
})

onBeforeUnmount(() => {
  if (scrollObserver) {
    scrollObserver.disconnect()
  }
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
/* Pastikan tidak ada height constraint di sini */
</style>