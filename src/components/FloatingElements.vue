<template>
  <div class="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
    <!-- WhatsApp Button -->
    <transition
      enter-active-class="transition-all duration-300 delay-300"
      enter-from-class="opacity-0 scale-0 translate-y-4"
      enter-to-class="opacity-100 scale-100 translate-y-0"
      leave-active-class="transition-all duration-300"
      leave-from-class="opacity-100 scale-100 translate-y-0"
      leave-to-class="opacity-0 scale-0 translate-y-4"
    >
      <a
        v-show="isVisible"
        :href="whatsappLink"
        target="_blank"
        rel="noopener noreferrer"
        class="group relative w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-2xl hover:shadow-[0_20px_60px_-15px_rgba(34,197,94,0.6)] transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 flex items-center justify-center active:scale-95"
        @mouseenter="showTooltip('whatsapp')"
        @mouseleave="hideTooltip"
      >
        <!-- WhatsApp Icon -->
        <svg class="w-8 h-8 text-white transform group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>

        <!-- Animated rings -->
        <span class="absolute inset-0 rounded-2xl border-2 border-green-400/30 animate-ping-slow"></span>
        <span class="absolute inset-0 rounded-2xl border-2 border-green-400/20 animate-ping-slow" style="animation-delay: 0.5s"></span>

        <!-- Tooltip -->
        <transition
          enter-active-class="transition-all duration-200"
          enter-from-class="opacity-0 -translate-x-2"
          enter-to-class="opacity-100 translate-x-0"
          leave-active-class="transition-all duration-200"
          leave-from-class="opacity-100 translate-x-0"
          leave-to-class="opacity-0 -translate-x-2"
        >
          <div
            v-show="activeTooltip === 'whatsapp'"
            class="absolute right-full mr-4 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-xl shadow-xl whitespace-nowrap pointer-events-none"
          >
            Chat on WhatsApp
            <div class="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full w-0 h-0 border-8 border-transparent border-l-gray-900"></div>
          </div>
        </transition>

        <!-- Notification Badge -->
        <div class="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full border-2 border-white flex items-center justify-center">
          <span class="text-white text-xs font-bold">1</span>
        </div>
      </a>
    </transition>

    <!-- Email Button -->
    <transition
      enter-active-class="transition-all duration-300 delay-400"
      enter-from-class="opacity-0 scale-0 translate-y-4"
      enter-to-class="opacity-100 scale-100 translate-y-0"
      leave-active-class="transition-all duration-300"
      leave-from-class="opacity-100 scale-100 translate-y-0"
      leave-to-class="opacity-0 scale-0 translate-y-4"
    >
      <a
        v-show="isVisible"
        :href="emailLink"
        class="group relative w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl shadow-2xl hover:shadow-[0_20px_60px_-15px_rgba(59,130,246,0.6)] transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 flex items-center justify-center active:scale-95"
        @mouseenter="showTooltip('email')"
        @mouseleave="hideTooltip"
      >
        <!-- Email Icon -->
        <svg class="w-8 h-8 text-white transform group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
        </svg>

        <!-- Animated rings -->
        <span class="absolute inset-0 rounded-2xl border-2 border-blue-400/30 animate-ping-slow"></span>
        <span class="absolute inset-0 rounded-2xl border-2 border-blue-400/20 animate-ping-slow" style="animation-delay: 0.5s"></span>

        <!-- Tooltip -->
        <transition
          enter-active-class="transition-all duration-200"
          enter-from-class="opacity-0 -translate-x-2"
          enter-to-class="opacity-100 translate-x-0"
          leave-active-class="transition-all duration-200"
          leave-from-class="opacity-100 translate-x-0"
          leave-to-class="opacity-0 -translate-x-2"
        >
          <div
            v-show="activeTooltip === 'email'"
            class="absolute right-full mr-4 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-xl shadow-xl whitespace-nowrap pointer-events-none"
          >
            Send us an email
            <div class="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full w-0 h-0 border-8 border-transparent border-l-gray-900"></div>
          </div>
        </transition>
      </a>
    </transition>

    <!-- Phone Button (Optional) -->
    <transition
      enter-active-class="transition-all duration-300 delay-500"
      enter-from-class="opacity-0 scale-0 translate-y-4"
      enter-to-class="opacity-100 scale-100 translate-y-0"
      leave-active-class="transition-all duration-300"
      leave-from-class="opacity-100 scale-100 translate-y-0"
      leave-to-class="opacity-0 scale-0 translate-y-4"
    >
      <a
        v-show="isVisible && showPhoneButton"
        :href="phoneLink"
        class="group relative w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl shadow-2xl hover:shadow-[0_20px_60px_-15px_rgba(168,85,247,0.6)] transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 flex items-center justify-center active:scale-95"
        @mouseenter="showTooltip('phone')"
        @mouseleave="hideTooltip"
      >
        <!-- Phone Icon -->
        <svg class="w-8 h-8 text-white transform group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
        </svg>

        <!-- Animated rings -->
        <span class="absolute inset-0 rounded-2xl border-2 border-purple-400/30 animate-ping-slow"></span>

        <!-- Tooltip -->
        <transition
          enter-active-class="transition-all duration-200"
          enter-from-class="opacity-0 -translate-x-2"
          enter-to-class="opacity-100 translate-x-0"
          leave-active-class="transition-all duration-200"
          leave-from-class="opacity-100 translate-x-0"
          leave-to-class="opacity-0 -translate-x-2"
        >
          <div
            v-show="activeTooltip === 'phone'"
            class="absolute right-full mr-4 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-xl shadow-xl whitespace-nowrap pointer-events-none"
          >
            Call us now
            <div class="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full w-0 h-0 border-8 border-transparent border-l-gray-900"></div>
          </div>
        </transition>
      </a>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  whatsappNumber: {
    type: String,
    default: '6281234567890'
  },
  emailAddress: {
    type: String,
    default: 'info@psggroup.id'
  },
  phoneNumber: {
    type: String,
    default: ''
  },
  whatsappMessage: {
    type: String,
    default: 'Hello! I would like to know more about your services.'
  },
  showPhoneButton: {
    type: Boolean,
    default: false
  }
})

const isVisible = ref(false)
const activeTooltip = ref(null)

const whatsappLink = computed(() => {
  const message = encodeURIComponent(props.whatsappMessage)
  return `https://wa.me/${props.whatsappNumber}?text=${message}`
})

const emailLink = computed(() => {
  return `mailto:${props.emailAddress}?subject=Inquiry&body=Hello, I would like to know more about your services.`
})

const phoneLink = computed(() => {
  return `tel:${props.phoneNumber}`
})

const showTooltip = (type) => {
  activeTooltip.value = type
}

const hideTooltip = () => {
  activeTooltip.value = null
}

const handleScroll = () => {
  isVisible.value = window.scrollY > 300
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  handleScroll() // Check initial position
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
@keyframes ping-slow {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  75%, 100% {
    transform: scale(1.3);
    opacity: 0;
  }
}

.animate-ping-slow {
  animation: ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite;
}

/* Responsive adjustments */
@media (max-width: 640px) {
  .fixed.bottom-8.right-8 {
    bottom: 1.5rem;
    right: 1.5rem;
  }
}
</style>