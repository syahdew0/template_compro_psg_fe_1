<template>
  <div class="relative w-full h-screen overflow-hidden">
    <!-- Wrapper untuk Slide -->
    <div 
      id="HorizontalSlides" 
      class="flex w-full h-screen flex-nowrap transition-transform duration-500 ease-in-out"
      :style="{ transform: `translateX(-${(currentSlide - 1) * 100}%)` }"
      @wheel="handleScroll"
    >
      <SlideBeranda1 class="slide w-full h-screen flex-shrink-0 flex justify-center items-center" />
      <SlideBeranda2 class="slide w-full h-screen flex-shrink-0 flex justify-center items-center" />
      <SlideBeranda3 class="slide w-full h-screen flex-shrink-0 flex justify-center items-center" />
    </div>

    <!-- Navigasi Angka dengan Animasi Modern -->
    <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-6 z-20">
      <button 
        v-for="num in [1, 2, 3]" 
        :key="num"
        @click="goToSlide(num)"
        class="relative flex flex-col items-center justify-center group transition-all duration-300"
        :class="currentSlide === num ? 'h-14 transform -translate-y-2' : 'h-8'"
      >
        <!-- Circle Background on Active -->
        <div 
          v-if="currentSlide === num"
          class="absolute inset-0 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full -translate-y-1 animate-pulse-subtle"
        ></div>
        
        <!-- Angka -->
        <span 
          class="relative z-10 w-10 h-10 flex items-center justify-center text-white font-bold transition-all duration-300"
          :class="currentSlide === num ? 'text-xl scale-125' : 'text-lg scale-100 group-hover:scale-110'"
        >
          {{ num }}
        </span>
        
        <!-- Dua Garis di Bawah Jika Aktif -->
        <div v-if="currentSlide === num" class="flex flex-col items-center mt-1 space-y-1">
          <div class="w-6 h-1 bg-white rounded-full animate-slide-in"></div>
          <div class="w-6 h-1 bg-white rounded-full animate-slide-in-delayed"></div>
        </div>

        <!-- Hover Effect Dot -->
        <div 
          v-else
          class="absolute bottom-0 w-1 h-1 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        ></div>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import SlideBeranda1 from "@/components/SlideSatu.vue";
import SlideBeranda2 from "@/components/SlideDua.vue";
import SlideBeranda3 from "@/components/SlideTiga.vue";

const currentSlide = ref(1);

const goToSlide = (num) => {
  currentSlide.value = num;
};

// Fungsi untuk mendeteksi scroll horizontal
const handleScroll = (event) => {
  if (event.deltaY > 0) {
    // Scroll ke kanan
    if (currentSlide.value < 3) {
      currentSlide.value += 1;
    }
  } else if (event.deltaY < 0) {
    // Scroll ke kiri
    if (currentSlide.value > 1) {
      currentSlide.value -= 1;
    }
  }
};

// Deteksi perubahan slide berdasarkan posisi scroll
const updateSlideOnScroll = () => {
  const slides = document.querySelectorAll(".slide");
  let visibleSlide = 1;

  slides.forEach((slide, index) => {
    const rect = slide.getBoundingClientRect();
    if (rect.left >= 0 && rect.left < window.innerWidth / 2) {
      visibleSlide = index + 1;
    }
  });

  currentSlide.value = visibleSlide;
};

onMounted(() => {
  window.addEventListener("scroll", updateSlideOnScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", updateSlideOnScroll);
});
</script>

<style scoped>
/* Pulse Subtle Animation */
@keyframes pulse-subtle {
  0%, 100% { 
    opacity: 0.3;
    transform: scale(1);
  }
  50% { 
    opacity: 0.5;
    transform: scale(1.1);
  }
}

.animate-pulse-subtle {
  animation: pulse-subtle 2s ease-in-out infinite;
}

/* Slide In Animations */
@keyframes slideIn {
  from {
    width: 0;
    opacity: 0;
  }
  to {
    width: 1.5rem;
    opacity: 1;
  }
}

@keyframes slideInDelayed {
  from {
    width: 0;
    opacity: 0;
  }
  to {
    width: 1.5rem;
    opacity: 1;
  }
}

.animate-slide-in {
  animation: slideIn 0.3s ease-out forwards;
}

.animate-slide-in-delayed {
  animation: slideInDelayed 0.3s ease-out 0.1s forwards;
}
</style>