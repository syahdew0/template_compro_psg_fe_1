<template>
  <section class="relative py-20 md:py-32 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 overflow-hidden">
    <!-- Animated Background -->
    <div class="absolute inset-0 opacity-20">
      <div class="absolute top-0 left-0 w-full h-full" style="background-image: radial-gradient(circle, white 1px, transparent 1px); background-size: 30px 30px;"></div>
    </div>

    <!-- Floating orbs -->
    <div class="absolute inset-0 pointer-events-none">
      <div class="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-float-diagonal"></div>
      <div class="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float-diagonal" style="animation-delay: 2s"></div>
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-morph-blob"></div>
    </div>

    <div class="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
      <div class="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        <!-- Left Column - Contact Info -->
        <div class="space-y-8">
          <!-- Section Header -->
          <div>
            <div 
              class="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full mb-6 opacity-0 -translate-x-8"
              v-animate:100="'fadeInLeft'"
            >
              <div class="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
              <span class="text-sm font-semibold text-cyan-300 uppercase tracking-wider">
                Get In Touch
              </span>
            </div>

            <h2 
              class="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 opacity-0 -translate-x-8"
              v-animate:200="'fadeInLeft'"
            >
              Let's Start Your
              <span class="block mt-2 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Digital Journey
              </span>
            </h2>

            <p 
              class="text-lg md:text-xl text-gray-300 leading-relaxed opacity-0 -translate-x-8"
              v-animate:300="'fadeInLeft'"
            >
              Ready to transform your business? We're here to help you succeed in the digital world.
            </p>
          </div>

          <!-- Contact Cards -->
          <div class="space-y-4">
            <!-- Email Card -->
            <div 
              class="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 opacity-0 -translate-x-8"
              v-animate:400="'fadeInLeft'"
            >
              <div class="flex items-start gap-4">
                <div class="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <div class="flex-1">
                  <h3 class="text-white font-bold text-lg mb-1">Email Us</h3>
                  <p class="text-gray-400 text-sm mb-2">Send us an email anytime</p>
                  <a :href="'mailto:' + contactInfo.email" class="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors">
                    {{ contactInfo.email }}
                  </a>
                </div>
              </div>
              <div class="absolute inset-0 bg-gradient-to-r from-blue-500/0 to-cyan-500/0 group-hover:from-blue-500/5 group-hover:to-cyan-500/5 rounded-2xl transition-all duration-300"></div>
            </div>

            <!-- Phone Card -->
            <div 
              class="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 opacity-0 -translate-x-8"
              v-animate:500="'fadeInLeft'"
            >
              <div class="flex items-start gap-4">
                <div class="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                  </svg>
                </div>
                <div class="flex-1">
                  <h3 class="text-white font-bold text-lg mb-1">Call Us</h3>
                  <p class="text-gray-400 text-sm mb-2">Mon-Fri from 8am to 5pm</p>
                  <a :href="'tel:' + contactInfo.phone" class="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors">
                    {{ contactInfo.phone }}
                  </a>
                </div>
              </div>
              <div class="absolute inset-0 bg-gradient-to-r from-purple-500/0 to-pink-500/0 group-hover:from-purple-500/5 group-hover:to-pink-500/5 rounded-2xl transition-all duration-300"></div>
            </div>

            <!-- Location Card -->
            <div 
              class="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 opacity-0 -translate-x-8"
              v-animate:600="'fadeInLeft'"
            >
              <div class="flex items-start gap-4">
                <div class="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                </div>
                <div class="flex-1">
                  <h3 class="text-white font-bold text-lg mb-1">Visit Us</h3>
                  <p class="text-gray-400 text-sm mb-2">Come say hello at our office</p>
                  <p class="text-cyan-400 font-semibold">
                    {{ contactInfo.address }}
                  </p>
                </div>
              </div>
              <div class="absolute inset-0 bg-gradient-to-r from-orange-500/0 to-red-500/0 group-hover:from-orange-500/5 group-hover:to-red-500/5 rounded-2xl transition-all duration-300"></div>
            </div>
          </div>

          <!-- Social Links -->
          <div 
            class="flex items-center gap-4 opacity-0 -translate-x-8"
            v-animate:700="'fadeInLeft'"
          >
            <span class="text-gray-400 font-medium">Follow us:</span>
            <div class="flex gap-3">
              <a
                v-for="(social, index) in contactInfo.socials"
                :key="index"
                :href="social.url"
                target="_blank"
                rel="noopener noreferrer"
                class="w-12 h-12 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl flex items-center justify-center hover:bg-white/10 hover:border-cyan-400/50 hover:scale-110 transition-all duration-300 group"
              >
                <i :class="social.icon" class="text-gray-400 group-hover:text-cyan-400 transition-colors"></i>
              </a>
            </div>
          </div>
        </div>

        <!-- Right Column - Contact Form -->
        <div 
          class="relative opacity-0 translate-x-8"
          v-animate:400="'fadeInRight'"
        >
          <div class="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-10 shadow-2xl">
            <!-- Decorative elements -->
            <div class="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-cyan-400/20 to-blue-400/20 rounded-3xl blur-xl"></div>
            <div class="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-3xl blur-xl"></div>

            <form @submit.prevent="handleSubmit" class="relative space-y-6">
              <!-- Name Input -->
              <div class="group">
                <label class="block text-sm font-semibold text-white mb-2">Full Name</label>
                <input
                  v-model="formData.name"
                  type="text"
                  required
                  placeholder="John Doe"
                  class="w-full px-4 py-4 bg-white/5 border-2 border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-cyan-400 focus:bg-white/10 transition-all duration-300 outline-none"
                />
              </div>

              <!-- Email Input -->
              <div class="group">
                <label class="block text-sm font-semibold text-white mb-2">Email Address</label>
                <input
                  v-model="formData.email"
                  type="email"
                  required
                  placeholder="john@example.com"
                  class="w-full px-4 py-4 bg-white/5 border-2 border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-cyan-400 focus:bg-white/10 transition-all duration-300 outline-none"
                />
              </div>

              <!-- Phone Input -->
              <div class="group">
                <label class="block text-sm font-semibold text-white mb-2">Phone Number</label>
                <input
                  v-model="formData.phone"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  class="w-full px-4 py-4 bg-white/5 border-2 border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-cyan-400 focus:bg-white/10 transition-all duration-300 outline-none"
                />
              </div>

              <!-- Subject Input -->
              <div class="group">
                <label class="block text-sm font-semibold text-white mb-2">Subject</label>
                <input
                  v-model="formData.subject"
                  type="text"
                  required
                  placeholder="How can we help you?"
                  class="w-full px-4 py-4 bg-white/5 border-2 border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-cyan-400 focus:bg-white/10 transition-all duration-300 outline-none"
                />
              </div>

              <!-- Message Textarea -->
              <div class="group">
                <label class="block text-sm font-semibold text-white mb-2">Message</label>
                <textarea
                  v-model="formData.message"
                  required
                  rows="4"
                  placeholder="Tell us more about your project..."
                  class="w-full px-4 py-4 bg-white/5 border-2 border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-cyan-400 focus:bg-white/10 transition-all duration-300 outline-none resize-none"
                ></textarea>
              </div>

              <!-- Submit Button -->
              <button
                type="submit"
                :disabled="isSubmitting"
                class="group relative w-full px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-lg rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_10px_40px_-10px_rgba(6,182,212,0.5)] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span class="relative z-10 flex items-center justify-center gap-3">
                  <span v-if="!isSubmitting">Send Message</span>
                  <span v-else>Sending...</span>
                  <svg v-if="!isSubmitting" class="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                  <svg v-else class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                </span>
                <div class="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 transform translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
              </button>

              <!-- Success Message -->
              <div 
                v-if="showSuccess"
                class="flex items-center gap-3 p-4 bg-green-500/20 border border-green-500/50 rounded-xl text-green-300"
              >
                <svg class="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <span class="font-medium">Thank you! We'll get back to you soon.</span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, defineProps, watchEffect } from 'vue'

const props = defineProps({
  pageData: {
    type: Object,
    default: () => ({})
  }
})

const contactInfo = ref({
  email: 'info@psggroup.id',
  phone: '+62 812-3456-7890',
  address: 'Medan, North Sumatra, Indonesia',
  socials: [
    { icon: 'fab fa-facebook-f', url: '#' },
    { icon: 'fab fa-twitter', url: '#' },
    { icon: 'fab fa-linkedin-in', url: '#' },
    { icon: 'fab fa-instagram', url: '#' }
  ]
})

const formData = ref({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
})

const isSubmitting = ref(false)
const showSuccess = ref(false)

const handleSubmit = async () => {
  isSubmitting.value = true

  // Simulate API call
  setTimeout(() => {
    isSubmitting.value = false
    showSuccess.value = true

    // Reset form
    formData.value = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    }

    // Hide success message after 5 seconds
    setTimeout(() => {
      showSuccess.value = false
    }, 5000)
  }, 2000)
}

function parse(data) {
  if (!data) return {}
  return typeof data === 'string' ? JSON.parse(data) : data
}

watchEffect(() => {
  const allData = props.pageData || {}
  const contactSection = parse(allData.contact_info) || {}

  if (Object.keys(contactSection).length > 0) {
    contactInfo.value = {
      email: contactSection.email || contactInfo.value.email,
      phone: contactSection.phone || contactInfo.value.phone,
      address: contactSection.address || contactInfo.value.address,
      socials: contactSection.socials || contactInfo.value.socials
    }
  }
})
</script>

<style scoped>
@keyframes float-diagonal {
  0%, 100% {
    transform: translate(0, 0) rotate(0deg);
  }
  25% {
    transform: translate(15px, -15px) rotate(3deg);
  }
  50% {
    transform: translate(0, -30px) rotate(0deg);
  }
  75% {
    transform: translate(-15px, -15px) rotate(-3deg);
  }
}

@keyframes morph-blob {
  0%, 100% {
    border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
  }
  25% {
    border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%;
  }
  50% {
    border-radius: 40% 60% 60% 40% / 70% 30% 50% 60%;
  }
  75% {
    border-radius: 70% 30% 40% 60% / 40% 70% 60% 50%;
  }
}

.animate-float-diagonal {
  animation: float-diagonal 8s ease-in-out infinite;
}

.animate-morph-blob {
  animation: morph-blob 10s ease-in-out infinite;
}
</style>