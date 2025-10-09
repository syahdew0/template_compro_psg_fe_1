<template>
  <section class="relative py-20 md:py-32 bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden">
    <!-- Particles Background -->
    <vue-particles
      id="orgParticles"
      :options="particlesOptions"
      class="absolute inset-0 z-0"
    />

    <!-- Background Decorations -->
    <div class="absolute inset-0 pointer-events-none overflow-hidden">
      <div class="absolute top-20 -left-20 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl animate-float-slow"></div>
      <div class="absolute bottom-20 -right-20 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl animate-float-slow" style="animation-delay: 2s"></div>
      <div class="absolute top-1/2 left-1/3 w-80 h-80 bg-cyan-200/10 rounded-full blur-3xl animate-morph-blob"></div>
    </div>

    <!-- Grid Pattern Overlay -->
    <div class="absolute inset-0 opacity-[0.02]" style="background-image: linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px); background-size: 50px 50px;"></div>

    <div class="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div 
          class="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200/50 rounded-full mb-6"
        >
          <div class="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
          <span class="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent uppercase tracking-wider">
            Our Team
          </span>
        </div>

        <h2 class="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-4">
          Struktur <span class="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Organisasi</span>
        </h2>

        <p class="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
          Tim profesional yang solid untuk mendukung kesuksesan
        </p>
      </div>

      <!-- Founder Section -->
      <div class="flex flex-col items-center mb-12">
        <div class="relative group">
          <!-- Founder Card -->
          <div class="relative bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md text-center border-t-4 border-blue-600 hover:shadow-[0_20px_60px_-15px_rgba(59,130,246,0.4)] transition-all duration-500 hover:-translate-y-2">
            <!-- Icon -->
            <div class="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
              <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path>
              </svg>
            </div>
            
            <h3 class="text-2xl font-bold text-gray-900 mb-2">Founder</h3>
            <p class="text-sm text-gray-500">Company Leader</p>

            <!-- Decorative elements -->
            <div class="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div class="absolute -bottom-2 -left-2 w-6 h-6 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>

          <!-- Glow effect -->
          <div class="absolute -inset-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 -z-10"></div>
        </div>

        <!-- Connection Line -->
        <div class="w-1 h-16 bg-gradient-to-b from-blue-500 to-green-500 relative">
          <div class="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
          <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
        </div>

        <!-- PA Card -->
        <div class="relative bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 rounded-2xl shadow-lg p-6 w-full max-w-md text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <h4 class="text-lg font-bold text-blue-900">Personal Assistant (PA)</h4>
          <p class="text-sm text-blue-600 mt-1">Executive Support</p>
        </div>

        <!-- Connection Line to GM -->
        <div class="w-1 h-24 bg-gradient-to-b from-green-500 to-emerald-500 relative">
          <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
        </div>
      </div>

      <!-- GM + Finance Section -->
      <div class="relative mb-24">
        <!-- Horizontal Connector -->
        <div class="absolute top-12 left-[10%] right-[10%] h-1 bg-gradient-to-r from-transparent via-green-400 to-transparent z-0">
          <div class="absolute top-1/2 left-0 w-3 h-3 bg-green-500 rounded-full -translate-y-1/2 animate-pulse"></div>
          <div class="absolute top-1/2 right-0 w-3 h-3 bg-green-500 rounded-full -translate-y-1/2 animate-pulse"></div>
          <div class="absolute top-1/2 left-1/2 w-3 h-3 bg-green-500 rounded-full -translate-x-1/2 -translate-y-1/2 animate-pulse" style="animation-delay: 0.2s"></div>
        </div>

        <!-- Finance Role Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 relative z-10">
          <div
            v-for="role in financeRoles"
            :key="role"
          >
            <div 
              class="group relative bg-white rounded-2xl shadow-lg border-t-4 border-green-500 p-6 text-center hover:shadow-2xl transition-all duration-500 hover:-translate-y-3"
              :class="role === 'General Manager' ? 'md:col-span-1 ring-2 ring-green-300' : ''"
            >
              <!-- Icon based on role -->
              <div class="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <svg v-if="role === 'General Manager'" class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                </svg>
                <svg v-else-if="role.includes('Finance') || role.includes('Accounting')" class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <svg v-else-if="role.includes('Payroll')" class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
                <svg v-else class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                </svg>
              </div>

              <h4 class="text-sm font-bold text-gray-800 group-hover:text-green-600 transition-colors">{{ role }}</h4>
              
              <!-- Hover effect line -->
              <div class="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 to-emerald-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-b-2xl"></div>

              <!-- GM Badge -->
              <div v-if="role === 'General Manager'" class="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold rounded-full shadow-lg">
                GM
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Connection to Divisions -->
      <div class="relative mb-16">
        <div class="absolute -top-12 left-1/2 -translate-x-1/2 w-1 h-24 bg-gradient-to-b from-emerald-500 to-gray-400"></div>
        <div class="absolute top-12 left-[10%] right-[10%] h-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent">
          <div class="absolute top-1/2 left-1/4 w-3 h-3 bg-gray-400 rounded-full -translate-y-1/2 animate-pulse"></div>
          <div class="absolute top-1/2 right-1/4 w-3 h-3 bg-gray-400 rounded-full -translate-y-1/2 animate-pulse" style="animation-delay: 0.2s"></div>
        </div>
      </div>

      <!-- Divisions Grid -->
      <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-2 relative z-10">
        <div
          v-for="(division, index) in divisions"
          :key="index"
        >
          <div 
            class="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl p-8 border-t-4 transition-all duration-500 hover:-translate-y-2"
            :class="`border-${division.color}-500`"
          >
            <!-- Header -->
            <div class="mb-6 pb-6 border-b-2 border-gray-100">
              <div class="flex items-start justify-between mb-3">
                <!-- Icon -->
                <div 
                  class="w-16 h-16 rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300"
                  :class="`bg-gradient-to-br from-${division.color}-500 to-${division.color}-600`"
                >
                  <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                  </svg>
                </div>

                <!-- Badge -->
                <span 
                  class="px-3 py-1 text-xs font-bold rounded-full"
                  :class="`bg-${division.color}-100 text-${division.color}-700`"
                >
                  {{ division.roles.length }} Roles
                </span>
              </div>

              <h4 class="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                {{ division.title }}
              </h4>
            </div>

            <!-- Roles List -->
            <ul class="space-y-3">
              <li
                v-for="(r, i) in division.roles"
                :key="i"
                class="flex items-start gap-3 p-3 rounded-xl transition-all duration-300 hover:translate-x-2"
                :class="[
                  r.level === 'staff' ? 'bg-gray-50 hover:bg-gray-100' : '',
                  r.level === 'manager' ? 'bg-yellow-50 hover:bg-yellow-100' : ''
                ]"
              >
                <!-- Icon -->
                <div 
                  class="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center"
                  :class="[
                    r.level === 'staff' ? 'bg-gray-200' : '',
                    r.level === 'manager' ? 'bg-yellow-200' : ''
                  ]"
                >
                  <svg class="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"></path>
                  </svg>
                </div>

                <!-- Role Name -->
                <span 
                  class="flex-1 text-sm font-medium"
                  :class="[
                    r.level === 'staff' ? 'text-gray-700' : '',
                    r.level === 'manager' ? 'text-yellow-800' : ''
                  ]"
                >
                  {{ r.name }}
                </span>

                <!-- Level Badge -->
                <span 
                  v-if="r.level === 'manager'"
                  class="text-xs px-2 py-1 bg-yellow-200 text-yellow-800 rounded-full font-semibold"
                >
                  Manager
                </span>
              </li>
            </ul>

            <!-- Decorative corner -->
            <div 
              class="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-all duration-300"
              :class="`border-${division.color}-300`"
            ></div>

            <!-- Bottom decoration line -->
            <div 
              class="absolute bottom-0 left-0 right-0 h-1 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-3xl"
              :class="`bg-gradient-to-r from-${division.color}-500 to-${division.color}-600`"
            ></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// Data for organizational structure
const financeRoles = [
  "Admin Payroll",
  "Finance Officer",
  "General Manager",
  "Accounting & Tax Officer",
  "Purchasing Officer"
]

const divisions = [
  {
    title: "Head of People & Culture",
    color: "yellow",
    roles: [
      { name: "Talent Acquisition & Development Officer", level: "staff" },
      { name: "Engagement & Culture Officer", level: "staff" },
      { name: "People & Operations Coordinator (HR + GA)", level: "staff" },
      { name: "Housekeeping Coordinator (Hospitality)", level: "staff" }
    ]
  },
  {
    title: "Technical Project Manager",
    color: "purple",
    roles: [
      { name: "Fullstack Developer(s)", level: "staff" },
      { name: "UI/UX Designer", level: "staff" },
      { name: "QA Manager", level: "staff" },
      { name: "Technical Support (AI-Assisted)", level: "staff" },
      { name: "Customer Support (AI-Assisted)", level: "staff" }
    ]
  },
  {
    title: "Property Operations Supervisor",
    color: "cyan",
    roles: [
      { name: "Maintenance & Unit Readiness Coordinator", level: "staff" },
      { name: "Freelance Booking Team (Komisi & SLA-based)", level: "staff" },
      { name: "Partnership & Owner Relation Coordinator", level: "staff" }
    ]
  },
  {
    title: "Digital Growth & Marketing Manager",
    color: "pink",
    roles: [
      { name: "SEO Specialist", level: "staff" },
      { name: "Social Media Strategist", level: "staff" },
      { name: "Software Consultant", level: "staff" },
      { name: "Sales Software Executive", level: "staff" },
      { name: "OTA Revenue Specialist", level: "staff" }
    ]
  }
]

// Particles Configuration
const particlesOptions = {
  particles: {
    number: {
      value: 40,
      density: {
        enable: true,
        value_area: 800
      }
    },
    color: {
      value: ['#3B82F6', '#06B6D4', '#8B5CF6']
    },
    shape: {
      type: 'circle'
    },
    opacity: {
      value: 0.3,
      random: true,
      anim: {
        enable: true,
        speed: 1,
        opacity_min: 0.1,
        sync: false
      }
    },
    size: {
      value: 3,
      random: true,
      anim: {
        enable: true,
        speed: 2,
        size_min: 0.1,
        sync: false
      }
    },
    line_linked: {
      enable: true,
      distance: 150,
      color: '#3B82F6',
      opacity: 0.2,
      width: 1
    },
    move: {
      enable: true,
      speed: 1.5,
      direction: 'none',
      random: false,
      straight: false,
      out_mode: 'out',
      bounce: false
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
        distance: 140,
        line_linked: {
          opacity: 0.5
        }
      },
      push: {
        particles_nb: 4
      }
    }
  },
  retina_detect: true
}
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

.animate-float-slow {
  animation: float-slow 8s ease-in-out infinite;
}

.animate-morph-blob {
  animation: morph-blob 10s ease-in-out infinite;
}
</style>