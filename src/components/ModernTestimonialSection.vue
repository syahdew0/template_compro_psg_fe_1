<template>
  <section class="relative py-20 md:py-32 bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">
    <!-- Background Decorations -->
    <div class="absolute inset-0 pointer-events-none">
      <div class="absolute top-20 -left-20 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl animate-float-slow"></div>
      <div class="absolute bottom-20 -right-20 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl animate-float-slow" style="animation-delay: 2s"></div>
    </div>

    <!-- Quote decoration -->
    <div class="absolute top-10 left-10 text-blue-200/20 text-[200px] font-bold leading-none pointer-events-none">"</div>

    <div class="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
      <!-- Section Header -->
      <div class="text-center max-w-3xl mx-auto mb-16">
        <div 
          class="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200/50 rounded-full mb-6 opacity-0 -translate-y-4"
          v-animate:100="'fadeInDown'"
        >
          <div class="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
          <span class="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent uppercase tracking-wider">
            Testimonials
          </span>
        </div>

        <h2 
          class="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-6 opacity-0 translate-y-8"
          v-animate:200="'fadeInUp'"
        >
          What Our <span class="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Clients Say</span>
        </h2>

        <p 
          class="text-lg md:text-xl text-gray-600 leading-relaxed opacity-0 translate-y-8"
          v-animate:300="'fadeInUp'"
        >
          Don't just take our word for it - hear from our satisfied clients
        </p>
      </div>

      <!-- Testimonials Carousel -->
      <div class="relative max-w-6xl mx-auto">
        <!-- Main Testimonial Card -->
        <div 
          class="relative bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-100 opacity-0 scale-95"
          v-animate:400="'zoomIn'"
        >
          <!-- Decorative elements -->
          <div class="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-3xl blur-2xl"></div>
          <div class="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-3xl blur-2xl"></div>

          <transition
            mode="out-in"
            enter-active-class="transition-all duration-500"
            enter-from-class="opacity-0 translate-x-8"
            enter-to-class="opacity-100 translate-x-0"
            leave-active-class="transition-all duration-500"
            leave-from-class="opacity-100 translate-x-0"
            leave-to-class="opacity-0 -translate-x-8"
          >
            <div :key="currentIndex" class="relative">
              <!-- Stars Rating -->
              <div class="flex justify-center mb-6">
                <div class="flex gap-1">
                  <svg
                    v-for="star in 5"
                    :key="star"
                    class="w-6 h-6 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                  </svg>
                </div>
              </div>

              <!-- Testimonial Text -->
              <div class="text-center mb-8">
                <p class="text-xl md:text-2xl text-gray-700 leading-relaxed font-medium italic">
                  "{{ testimonials[currentIndex].text }}"
                </p>
              </div>

              <!-- Client Info -->
              <div class="flex items-center justify-center gap-4">
                <!-- Avatar -->
                <div class="relative">
                  <div class="w-16 h-16 rounded-full overflow-hidden ring-4 ring-blue-100">
                    <img
                      :src="testimonials[currentIndex].avatar"
                      :alt="testimonials[currentIndex].name"
                      class="w-full h-full object-cover"
                    />
                  </div>
                  <div class="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center border-2 border-white">
                    <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                    </svg>
                  </div>
                </div>

                <!-- Name & Position -->
                <div class="text-left">
                  <h4 class="text-lg font-bold text-gray-900">
                    {{ testimonials[currentIndex].name }}
                  </h4>
                  <p class="text-sm text-gray-600">
                    {{ testimonials[currentIndex].position }}
                  </p>
                  <p class="text-sm font-semibold text-blue-600">
                    {{ testimonials[currentIndex].company }}
                  </p>
                </div>
              </div>
            </div>
          </transition>
        </div>

        <!-- Navigation Buttons -->
        <button
          @click="previousTestimonial"
          class="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 w-14 h-14 bg-white rounded-full shadow-xl hover:shadow-2xl flex items-center justify-center group transition-all duration-300 hover:scale-110 border border-gray-100 hover:border-blue-200"
        >
          <svg class="w-6 h-6 text-gray-600 group-hover:text-blue-600 transform group-hover:-translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
          </svg>
        </button>

        <button
          @click="nextTestimonial"
          class="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 w-14 h-14 bg-white rounded-full shadow-xl hover:shadow-2xl flex items-center justify-center group transition-all duration-300 hover:scale-110 border border-gray-100 hover:border-blue-200"
        >
          <svg class="w-6 h-6 text-gray-600 group-hover:text-blue-600 transform group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
          </svg>
        </button>

        <!-- Dots Indicator -->
        <div class="flex justify-center gap-2 mt-8">
          <button
            v-for="(testimonial, index) in testimonials"
            :key="index"
            @click="currentIndex = index"
            class="transition-all duration-300"
            :class="[
              index === currentIndex
                ? 'w-8 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full'
                : 'w-3 h-3 bg-gray-300 rounded-full hover:bg-gray-400'
            ]"
          ></button>
        </div>
      </div>

      <!-- Client Logos Grid -->
      <div 
        class="mt-20 opacity-0 translate-y-8"
        v-animate:600="'fadeInUp'"
      >
        <p class="text-center text-sm text-gray-500 font-semibold uppercase tracking-wider mb-8">
          Trusted by Leading Companies
        </p>
        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
          <div
            v-for="(logo, index) in clientLogos"
            :key="index"
            class="flex items-center justify-center opacity-50 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0"
          >
            <img
              :src="logo"
              alt="Client logo"
              class="max-h-12 w-auto object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, defineProps, watchEffect } from 'vue'

const props = defineProps({
  pageData: {
    type: Object,
    default: () => ({})
  }
})

const currentIndex = ref(0)
let autoplayInterval = null

const testimonials = ref([
  {
    text: "Working with this team has been an absolute game-changer for our business. Their expertise and dedication exceeded our expectations.",
    name: "John Anderson",
    position: "CEO",
    company: "Tech Innovations Inc.",
    avatar: "https://i.pravatar.cc/150?img=12"
  },
  {
    text: "The level of professionalism and quality of work is outstanding. They delivered our project on time and within budget.",
    name: "Sarah Mitchell",
    position: "Marketing Director",
    company: "Digital Solutions Ltd.",
    avatar: "https://i.pravatar.cc/150?img=45"
  },
  {
    text: "Exceptional service and support throughout our entire digital transformation journey. Highly recommended!",
    name: "Michael Chen",
    position: "CTO",
    company: "Global Enterprises",
    avatar: "https://i.pravatar.cc/150?img=33"
  },
  {
    text: "Their innovative approach and attention to detail helped us achieve results beyond our initial goals.",
    name: "Emily Rodriguez",
    position: "Founder",
    company: "StartUp Ventures",
    avatar: "https://i.pravatar.cc/150?img=47"
  }
])

const clientLogos = ref([
  'https://via.placeholder.com/120x40/3B82F6/FFFFFF?text=Company+1',
  'https://via.placeholder.com/120x40/8B5CF6/FFFFFF?text=Company+2',
  'https://via.placeholder.com/120x40/06B6D4/FFFFFF?text=Company+3',
  'https://via.placeholder.com/120x40/10B981/FFFFFF?text=Company+4',
  'https://via.placeholder.com/120x40/F59E0B/FFFFFF?text=Company+5',
  'https://via.placeholder.com/120x40/EF4444/FFFFFF?text=Company+6'
])

const nextTestimonial = () => {
  currentIndex.value = (currentIndex.value + 1) % testimonials.value.length
  resetAutoplay()
}

const previousTestimonial = () => {
  currentIndex.value = currentIndex.value === 0 
    ? testimonials.value.length - 1 
    : currentIndex.value - 1
  resetAutoplay()
}

const startAutoplay = () => {
  autoplayInterval = setInterval(() => {
    nextTestimonial()
  }, 5000)
}

const resetAutoplay = () => {
  if (autoplayInterval) {
    clearInterval(autoplayInterval)
  }
  startAutoplay()
}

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
  const testimonialsData = getItemByTag('testimonials', allData) || []
  const clientLogosData = getItemByTag('client_logos', allData) || []

  if (testimonialsData.length > 0) {
    testimonials.value = testimonialsData.map(item => ({
      text: item.content || item.text || '',
      name: item.title || item.name || '',
      position: item.position || '',
      company: item.company || '',
      avatar: item.image || item.avatar || `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`
    }))
  }

  if (clientLogosData.length > 0) {
    clientLogos.value = clientLogosData.map(item => item.image || item.logo)
  }
})

onMounted(() => {
  startAutoplay()
})

onBeforeUnmount(() => {
  if (autoplayInterval) {
    clearInterval(autoplayInterval)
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