<template>
  <section class="relative py-20 md:py-32 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
    <!-- Background Elements -->
    <div class="absolute inset-0 pointer-events-none">
      <div class="absolute top-0 left-1/4 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl animate-float-slow"></div>
      <div class="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl animate-float-slow" style="animation-delay: 3s"></div>
    </div>

    <div class="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
      <!-- Section Header -->
      <div class="text-center max-w-3xl mx-auto mb-16">
        <!-- Badge -->
        <div 
          class="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200/50 rounded-full mb-6 opacity-0 -translate-y-4"
          v-animate:100="'fadeInDown'"
        >
          <div class="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
          <span class="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent uppercase tracking-wider">
            {{ sectionData.badge || 'Our Services' }}
          </span>
        </div>

        <!-- Title -->
        <h2 
          class="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-6 opacity-0 translate-y-8"
          v-animate:200="'fadeInUp'"
        >
          <span class="block">{{ sectionData.title }}</span>
          <span v-if="sectionData.highlightTitle" class="block mt-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            {{ sectionData.highlightTitle }}
          </span>
        </h2>

        <!-- Description -->
        <p 
          class="text-lg md:text-xl text-gray-600 leading-relaxed opacity-0 translate-y-8"
          v-animate:300="'fadeInUp'"
        >
          {{ sectionData.description }}
        </p>
      </div>

      <!-- Services Grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="(service, index) in services"
          :key="index"
          class="group relative bg-white rounded-3xl p-8 shadow-lg border border-gray-100 hover:border-blue-200 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl opacity-0 translate-y-12"
          :class="`stagger-${index + 1}`"
          v-animate:[400+(index*100)]="'fadeInUp'"
        >
          <!-- Background Gradient on Hover -->
          <div class="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>

          <!-- Icon Container -->
          <div class="relative mb-6">
            <div class="relative w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg group-hover:shadow-xl">
              <!-- Icon -->
              <i v-if="service.icon" :class="service.icon" class="text-2xl text-white"></i>
              <svg v-else class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>

              <!-- Animated ring -->
              <div class="absolute inset-0 border-4 border-blue-400/30 rounded-2xl scale-100 group-hover:scale-125 opacity-100 group-hover:opacity-0 transition-all duration-500"></div>
            </div>

            <!-- Decorative dot -->
            <div class="absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>

          <!-- Content -->
          <div class="relative">
            <!-- Title -->
            <h3 class="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
              {{ service.title }}
            </h3>

            <!-- Description -->
            <p class="text-gray-600 leading-relaxed mb-6">
              {{ service.description }}
            </p>

            <!-- Features List -->
            <ul v-if="service.features && service.features.length" class="space-y-2 mb-6">
              <li 
                v-for="(feature, fIndex) in service.features"
                :key="fIndex"
                class="flex items-center gap-2 text-sm text-gray-600"
              >
                <svg class="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>{{ feature }}</span>
              </li>
            </ul>

            <!-- Learn More Link -->
            <a 
              v-if="service.link"
              :href="service.link"
              class="inline-flex items-center gap-2 text-blue-600 font-semibold group-hover:gap-3 transition-all duration-300"
            >
              <span>Learn More</span>
              <svg class="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </a>
          </div>

          <!-- Hover decoration line -->
          <div class="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-3xl"></div>

          <!-- Corner decoration -->
          <div class="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-gray-200 group-hover:border-blue-400 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
        </div>
      </div>

      <!-- Bottom CTA -->
      <div 
        class="text-center mt-16 opacity-0 translate-y-8"
        v-animate:800="'fadeInUp'"
      >
        <p class="text-gray-600 mb-6">{{ sectionData.ctaText || 'Need a custom solution?' }}</p>
        <a
          :href="sectionData.ctaLink || '#contact'"
          class="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg rounded-2xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_20px_60px_-15px_rgba(59,130,246,0.5)]"
        >
          <span class="relative z-10">{{ sectionData.ctaButtonText || 'Contact Us Today' }}</span>
          <svg class="w-5 h-5 relative z-10 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
          </svg>
          <div class="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 transform translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
        </a>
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

const sectionData = ref({
  badge: 'Our Services',
  title: 'What We Offer',
  highlightTitle: 'For Your Business',
  description: 'Comprehensive solutions tailored to meet your business needs',
  ctaText: 'Need a custom solution?',
  ctaButtonText: 'Contact Us Today',
  ctaLink: '#contact'
})

const services = ref([
  {
    icon: 'fas fa-laptop-code',
    title: 'Web Development',
    description: 'Build modern, responsive websites that engage your audience and drive results.',
    features: [
      'Responsive Design',
      'SEO Optimized',
      'Fast Loading',
      'Secure & Reliable'
    ],
    link: '#'
  },
  {
    icon: 'fas fa-mobile-alt',
    title: 'Mobile Apps',
    description: 'Create powerful mobile applications for iOS and Android platforms.',
    features: [
      'Cross-platform',
      'Native Performance',
      'User-friendly UI',
      'Cloud Integration'
    ],
    link: '#'
  },
  {
    icon: 'fas fa-cloud',
    title: 'Cloud Solutions',
    description: 'Scale your business with secure and reliable cloud infrastructure.',
    features: [
      'Scalable Architecture',
      'Data Security',
      '24/7 Monitoring',
      'Cost Effective'
    ],
    link: '#'
  },
  {
    icon: 'fas fa-chart-line',
    title: 'Digital Marketing',
    description: 'Grow your online presence with strategic digital marketing campaigns.',
    features: [
      'SEO & SEM',
      'Social Media',
      'Content Marketing',
      'Analytics'
    ],
    link: '#'
  },
  {
    icon: 'fas fa-shield-alt',
    title: 'Cybersecurity',
    description: 'Protect your business with comprehensive security solutions.',
    features: [
      'Threat Detection',
      'Data Encryption',
      'Security Audits',
      'Compliance'
    ],
    link: '#'
  },
  {
    icon: 'fas fa-headset',
    title: 'IT Consulting',
    description: 'Expert guidance to optimize your technology infrastructure.',
    features: [
      'Strategic Planning',
      'Tech Assessment',
      'Process Optimization',
      'Training & Support'
    ],
    link: '#'
  }
])

function parse(data) {
  if (!data) return {}
  return typeof data === 'string' ? JSON.parse(data) : data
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
  
  // Parse services section data
  const servicesSection = parse(allData.services_section) || {}
  const servicesItems = getItemByTag('services', allData) || []

  if (Object.keys(servicesSection).length > 0) {
    sectionData.value = {
      badge: servicesSection.badge || 'Our Services',
      title: servicesSection.title || 'What We Offer',
      highlightTitle: servicesSection.highlight_title || '',
      description: servicesSection.description || '',
      ctaText: servicesSection.cta_text || 'Need a custom solution?',
      ctaButtonText: servicesSection.cta_button_text || 'Contact Us Today',
      ctaLink: servicesSection.cta_link || '#contact'
    }
  }

  if (servicesItems.length > 0) {
    services.value = servicesItems.map(item => ({
      icon: item.icon || 'fas fa-star',
      title: item.title || '',
      description: item.content || item.description || '',
      features: item.features ? (Array.isArray(item.features) ? item.features : item.features.split(',').map(f => f.trim())) : [],
      link: item.link || '#'
    }))
  }
})
</script>

<style scoped>
@keyframes float-slow {
  0%, 100% {
    transform: translateY(0) translateX(0);
  }
  50% {
    transform: translateY(-20px) translateX(10px);
  }
}

.animate-float-slow {
  animation: float-slow 8s ease-in-out infinite;
}
</style>