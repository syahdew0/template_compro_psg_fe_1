import './public-path'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import axios from 'axios'
import { API_ENDPOINTS } from './config/api'
import './assets/tailwind.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import 'animate.css'
import './assets/animations.css'

// 🔹 Particles (paket resmi Vue 3)
import Particles from '@tsparticles/vue3'
import { loadSlim } from '@tsparticles/slim'

async function setFaviconFromAPI() {
  try {
    const res = await axios.get(API_ENDPOINTS.favicon)
    const faviconUrl = res.data.value
    if (faviconUrl) {
      const link = document.createElement('link')
      link.rel = 'icon'
      link.href = faviconUrl
      link.type = 'image/x-icon'
      const existing = document.querySelector('link[rel="icon"]')
      if (existing) document.head.removeChild(existing)
      document.head.appendChild(link)
    }
  } catch (e) {
    console.error('Gagal ambil favicon:', e)
  }
}

async function bootstrapApp() {
  await setFaviconFromAPI()

  const app = createApp(App)

  app.use(router)

  // ✅ Inisialisasi Particles + load engine slim
  app.use(Particles, {
    init: async (engine) => {
      await loadSlim(engine)
    }
  })

  // Directive animasi (punyamu, tetap dipakai)
  app.config.globalProperties.$animateCSS = (el, name, cb) => {
    const end = (ev) => {
      ev.stopPropagation()
      el.classList.remove('animate__animated', `animate__${name}`)
      el.removeEventListener('animationend', end)
      if (typeof cb === 'function') cb()
    }
    el.addEventListener('animationend', end)
    el.classList.add('animate__animated', `animate__${name}`)
  }

  app.directive('animate', {
    mounted(el, binding) {
      const animationName = binding.value || 'fadeInUp'
      const delay = Number(binding.arg || 0)
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              el.classList.add('animate__animated', `animate__${animationName}`)
            }, delay)
            io.unobserve(entry.target)
          }
        })
      }, { threshold: 0.1 })
      io.observe(el)
    }
  })

  app.mount('#app')
  console.log('🚀 App up with tsparticles slim + animations')
}
bootstrapApp()
