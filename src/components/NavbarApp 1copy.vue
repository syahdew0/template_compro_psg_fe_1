<template>
  <nav 
    class="bg-transparent fixed top-0 left-0 right-0 w-full p-4 z-50 transition-all duration-500"
    :class="scrolled ? 'bg-white/90 backdrop-blur-lg shadow-lg' : 'bg-transparent'"
  >
    <div class="flex items-center justify-between px-4 md:px-10 py-3 md:py-5 lg:py-3 lg:px-16">
      <!-- Logo with animation -->
      <div class="flex items-center space-x-2 group cursor-pointer">
        <div class="relative">
          <img 
            :src="logoUrl" 
            alt="Logo" 
            class="w-14 h-14 transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" 
            v-if="logoUrl"
          >
          <!-- Glow effect on logo -->
          <div class="absolute inset-0 bg-blue-500 rounded-full blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
        </div>
        <div :class="scrolled ? 'text-gray-800' : 'text-gray-800'">
          <p class="font-semibold text-lg block transform transition-all duration-300 group-hover:translate-x-1">
            {{ title }}
          </p>
          <p class="font-regular text-sm text-[#00B1D6] transform transition-all duration-300 group-hover:translate-x-1">
            {{ siteDescription }}
          </p>
        </div>
      </div>

      <!-- Navigasi Desktop dengan animasi underline -->
      <div class="hidden lg:flex space-x-6">
        <button 
          @click="navigateOrScroll('PageManagement')" 
          class="nav-link relative text-[#1E1E1E] hover:text-[#00B1D6] text-lg font-medium transition-colors duration-300"
        >
          Beranda
          <span class="nav-underline"></span>
        </button>
        <button 
          @click="navigateOrScroll('AnakPerusahaan')" 
          class="nav-link relative text-[#1E1E1E] hover:text-[#00B1D6] text-lg font-medium transition-colors duration-300"
        >
          Group
          <span class="nav-underline"></span>
        </button>
        <router-link 
          to="/careers" 
          class="nav-link relative text-[#1E1E1E] hover:text-[#00B1D6] text-lg font-medium transition-colors duration-300"
        >
          Careers
          <span class="nav-underline"></span>
        </router-link>
        <router-link 
          to="/post" 
          class="nav-link relative text-[#1E1E1E] hover:text-[#00B1D6] text-lg font-medium transition-colors duration-300"
        >
          News
          <span class="nav-underline"></span>
        </router-link>
        <button 
          @click="navigateOrScroll('contactpage')" 
          class="nav-link relative text-[#1E1E1E] hover:text-[#00B1D6] text-lg font-medium transition-colors duration-300"
        >
          Hubungi Kami
          <span class="nav-underline"></span>
        </button>
      </div>

      <!-- Tombol Menu Mobile dengan animasi -->
      <button 
        class="lg:hidden text-3xl text-gray-800 focus:outline-none ml-auto transform transition-transform duration-300 hover:scale-110" 
        @click="menuOpen = true"
      >
        <i class="fas fa-bars"></i>
      </button>
    </div>

    <!-- Mobile Menu dengan slide animation -->
    <transition name="slide-menu">
      <div
        v-show="menuOpen"
        class="fixed top-0 right-0 h-screen w-64 bg-gradient-to-br from-gray-900 to-gray-800 bg-opacity-95 backdrop-blur-lg shadow-2xl z-50"
      >
        <button 
          class="absolute top-4 right-4 text-3xl text-white transform transition-transform duration-300 hover:rotate-90" 
          @click="menuOpen = false"
        >
          <i class="fas fa-times"></i>
        </button>

        <div class="flex flex-col items-end mt-16 space-y-6 pr-6 z-50">
          <button 
            @click="handleMobileClick('PageManagement')" 
            class="mobile-nav-link text-white text-lg hover:text-[#00B1D6] transform transition-all duration-300"
          >
            Beranda
          </button>
          <button 
            @click="handleMobileClick('AnakPerusahaan')" 
            class="mobile-nav-link text-white text-lg hover:text-[#00B1D6] transform transition-all duration-300"
          >
            Group
          </button>
          <router-link 
            to="/careers" 
            class="mobile-nav-link text-white text-lg hover:text-[#00B1D6] transform transition-all duration-300" 
            @click="menuOpen = false"
          >
            Careers
          </router-link>
          <router-link 
            to="/post" 
            class="mobile-nav-link text-white text-lg hover:text-[#00B1D6] transform transition-all duration-300" 
            @click="menuOpen = false"
          >
            News
          </router-link>
          <button 
            @click="handleMobileClick('contactpage')" 
            class="mobile-nav-link text-white text-lg hover:text-[#00B1D6] transform transition-all duration-300"
          >
            Hubungi Kami
          </button>
        </div>

        <!-- Decorative elements -->
        <div class="absolute bottom-10 right-10 w-32 h-32 bg-[#00B1D6] rounded-full blur-3xl opacity-20"></div>
        <div class="absolute top-20 right-20 w-20 h-20 bg-blue-500 rounded-full blur-2xl opacity-20"></div>
      </div>
    </transition>

    <!-- Backdrop for mobile menu -->
    <transition name="fade">
      <div
        v-show="menuOpen"
        class="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
        @click="menuOpen = false"
      ></div>
    </transition>
  </nav>
</template>

<script setup>
import { ref, onMounted, nextTick, onBeforeUnmount } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import axios from 'axios'
import { API_ENDPOINTS } from '@/config/api'

const menuOpen = ref(false)
const logoUrl = ref('')
const title = ref('')
const siteDescription = ref('')
const scrolled = ref(false)
const websiteId = 1

const router = useRouter()
const route = useRoute()

// Handle scroll event
const handleScroll = () => {
  scrolled.value = window.scrollY > 50
}

const scrollToElement = (id) => {
  nextTick(() => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  })
}

const navigateOrScroll = (id) => {
  if (route.path !== '/') {
    localStorage.setItem('scrollTarget', id)
    router.push('/')
  } else {
    scrollToElement(id)
  }
}

const handleMobileClick = (id) => {
  menuOpen.value = false
  navigateOrScroll(id)
}

onMounted(async () => {
  // Add scroll listener
  window.addEventListener('scroll', handleScroll)

  try {
    const res = await axios.get(API_ENDPOINTS.settingLogo)
    if (res.data?.value) logoUrl.value = res.data.value
  } catch (err) {
    console.error('Gagal mengambil logo:', err)
  }

  try {
    const res = await axios.get(API_ENDPOINTS.siteSettings(websiteId))
    if (res.data.success) {
      const settings = res.data.settings
      title.value = settings?.title || 'Pasifik Sukses Gemilang'
      siteDescription.value = settings?.site_description || ''
    }
  } catch (err) {
    console.error('Gagal mengambil site setting:', err)
  }

  if (route.path === '/' && route.query.scrollTo) {
    scrollToElement(route.query.scrollTo)
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
/* Nav link underline animation */
.nav-link {
  position: relative;
}

.nav-underline {
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, #00B1D6, #114791);
  transition: width 0.3s ease;
}

.nav-link:hover .nav-underline {
  width: 100%;
}

/* Mobile nav animation */
.mobile-nav-link {
  position: relative;
  padding-right: 0;
  transition: padding-right 0.3s ease;
}

.mobile-nav-link:hover {
  padding-right: 10px;
}

.mobile-nav-link::before {
  content: '';
  position: absolute;
  right: -20px;
  top: 50%;
  transform: translateY(-50%);
  width: 0;
  height: 2px;
  background: #00B1D6;
  transition: width 0.3s ease;
}

.mobile-nav-link:hover::before {
  width: 15px;
}

/* Slide menu transition */
.slide-menu-enter-active,
.slide-menu-leave-active {
  transition: transform 0.3s ease;
}

.slide-menu-enter-from,
.slide-menu-leave-to {
  transform: translateX(100%);
}

/* Fade transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>