<template>
  <nav 
    class="bg-transparent fixed top-0 left-0 right-0 w-full p-2 md:p-4 z-50 transition-all duration-500"
    :class="scrolled ? 'bg-white/90 backdrop-blur-lg shadow-lg' : 'bg-transparent'"
  >
    <div class="flex items-center justify-between px-3 py-2 md:px-10 md:py-5 lg:py-3 lg:px-16">
      <!-- Logo with animation - Mobile Optimized -->
       <a href="/" class="flex items-center space-x-2 group cursor-pointer">
      <div class="flex items-center space-x-2 group cursor-pointer">
        <div class="relative">
          <img 
            :src="logoUrl" 
            alt="Logo" 
            class="w-10 h-10 md:w-14 md:h-14 transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" 
            v-if="logoUrl"
          >
          <!-- Glow effect on logo -->
          <div class="absolute inset-0 bg-blue-500 rounded-full blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
        </div>
        <div :class="scrolled ? 'text-gray-800' : 'text-gray-800'">
          <p class="font-semibold text-sm md:text-lg block transform transition-all duration-300 group-hover:translate-x-1">
            {{ title }}
          </p>
          <p class="font-regular text-xs md:text-sm text-[#00B1D6] transform transition-all duration-300 group-hover:translate-x-1">
            {{ siteDescription }}
          </p>
        </div>
      </div>
      </a>

      <!-- Navigasi Desktop dengan animasi underline -->
      <div class="hidden lg:flex space-x-6">
        <button 
          v-for="(item, index) in navItems"
          :key="index"
          @click="item.action" 
          class="nav-link relative text-[#1E1E1E] hover:text-[#00B1D6] text-lg font-medium transition-colors duration-300"
        >
          {{ item.label }}
          <span class="nav-underline"></span>
        </button>
      </div>

      <!-- Tombol Menu Mobile dengan animasi - Smaller Size -->
      <button 
        class="lg:hidden text-2xl md:text-3xl text-gray-800 focus:outline-none ml-auto transform transition-transform duration-300 hover:scale-110 p-2" 
        @click="menuOpen = true"
      >
        <i class="fas fa-bars"></i>
      </button>
    </div>

    <!-- Mobile Menu dengan slide animation - Narrower Width -->
    <transition name="slide-menu">
      <div
        v-show="menuOpen"
        class="fixed top-0 right-0 h-screen w-52 sm:w-64 bg-gradient-to-br from-gray-900 to-gray-800 bg-opacity-95 backdrop-blur-lg shadow-2xl z-50"
      >
        <button 
          class="absolute top-4 right-4 text-2xl text-white transform transition-transform duration-300 hover:rotate-90 p-2" 
          @click="menuOpen = false"
        >
          <i class="fas fa-times"></i>
        </button>

        <div class="flex flex-col items-end mt-16 space-y-4 pr-4 sm:pr-6 z-50">
          <button 
            v-for="(item, index) in navItems"
            :key="index"
            @click="handleMobileClick(item)" 
            class="mobile-nav-link text-white text-base sm:text-lg hover:text-[#00B1D6] transform transition-all duration-300"
          >
            {{ item.label }}
          </button>
        </div>

        <!-- Decorative elements - Adjusted for smaller menu -->
        <div class="absolute bottom-10 right-10 w-24 h-24 bg-[#00B1D6] rounded-full blur-3xl opacity-20"></div>
        <div class="absolute top-20 right-16 w-16 h-16 bg-blue-500 rounded-full blur-2xl opacity-20"></div>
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
import { ref, computed, onMounted, nextTick, onBeforeUnmount } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import axios from 'axios'
import { API_ENDPOINTS, API_URL } from '@/config/api'

/* global defineProps */
const props = defineProps({
  settings: Object
})

const menuOpen = ref(false)
const logoUrl = ref('')
const title = ref('Pasifik Sukses Gemilang')
const siteDescription = ref('Mitra Sukses Bersama')
const scrolled = ref(false)
const menus = ref([])
const websiteId = 1

const router = useRouter()
const route = useRoute()

// Static fallback menu items (menggunakan ID seperti versi asli)
const staticNavItems = [
  { label: 'Beranda', path: '#PageManagement' },
  { label: 'Group', path: '#AnakPerusahaan' },
  { label: 'Careers', path: '/careers' },
  { label: 'News', path: '/post' },
  { label: 'Hubungi Kami', path: '#contactpage' }
]

// Computed property untuk merge dynamic menu dengan actions
const navItems = computed(() => {
  if (menus.value.length > 0) {
    return menus.value.map(menu => ({
      id: menu.id,
      label: menu.title,
      path: menu.path,
      action: () => navigateOrScroll(menu)
    }))
  }
  
  // Fallback ke static menu
  return staticNavItems.map(item => ({
    label: item.label,
    path: item.path,
    action: () => navigateOrScroll(item)
  }))
})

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

const navigateOrScroll = (item) => {
  if (!item?.path) return

  if (item.path.startsWith('#')) {
    const targetId = item.path.slice(1)

    if (!targetId) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    if (route.path !== '/') {
      localStorage.setItem('scrollTarget', targetId)
      router.push('/')
    } else {
      scrollToElement(targetId)
    }
  } else {
    router.push(item.path)
  }
}

const handleMobileClick = (item) => {
  menuOpen.value = false
  setTimeout(() => item.action(), 150)
}

// Fetch logo dari API dengan fallback
const fetchLogo = async () => {
  try {
    const res = await axios.get(API_ENDPOINTS.settingLogo)
    const raw = res?.data || {}
    
    const candidate =
      raw.logo ||
      raw.icon ||
      raw.value ||
      raw?.data?.logo ||
      raw?.data?.icon ||
      raw?.data?.value ||
      ''

    const joinUrl = (base, path) =>
      base.replace(/\/+$/, '') + '/' + String(path).replace(/^\/+/, '')

    if (candidate) {
      logoUrl.value = String(candidate).startsWith('http')
        ? candidate
        : joinUrl(API_URL, candidate)
    } else {
      const fallback = props.settings?.logo || props.settings?.icon || ''
      logoUrl.value = fallback 
        ? (String(fallback).startsWith('http') ? fallback : joinUrl(API_URL, fallback)) 
        : ''
    }
  } catch (err) {
    console.error('Gagal mengambil logo:', err)
  }
}

// Fetch site settings (title & description)
const fetchSiteSettings = async () => {
  try {
    const res = await axios.get(API_ENDPOINTS.siteSettingsPublic(websiteId))
    const settings = res.data?.settings || res.data?.data || res.data
    
    if (settings) {
      title.value = settings.title || settings.site_title || title.value
      siteDescription.value = settings.site_description || settings.description || siteDescription.value
    }
  } catch (err) {
    console.error('Gagal mengambil site setting:', err)
  }
}

// Fetch menu dari API
const fetchMenu = async () => {
  try {
    const groupSlug = window.MENU_GROUP_SLUG || 'main'
    const res = await axios.get(API_ENDPOINTS.menuListByGroup(groupSlug))

    menus.value = (res.data?.data || res.data || [])
      .sort((a, b) => {
        if (a.order !== b.order) return a.order - b.order
        return a.id - b.id
      })
      .map((m) => ({
        ...m,
        path: m.path || m.link || '/',
        title: m.title || 'Tanpa Judul',
        target: m.open_in_new_tab ? '_blank' : '_self',
      }))
  } catch (err) {
    console.error('Error fetch menu:', err)
  }
}

onMounted(async () => {
  // Add scroll listener
  window.addEventListener('scroll', handleScroll)

  // Fetch semua data dinamis
  await fetchLogo()
  await fetchSiteSettings()
  await fetchMenu()

  // Handle scroll target dari localStorage atau query
  if (route.path === '/' && route.query.scrollTo) {
    scrollToElement(route.query.scrollTo)
  }
  
  const scrollTarget = localStorage.getItem('scrollTarget')
  if (scrollTarget) {
    nextTick(() => {
      scrollToElement(scrollTarget)
      localStorage.removeItem('scrollTarget')
    })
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