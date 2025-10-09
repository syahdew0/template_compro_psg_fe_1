<template>
  <div class="animated-text-container">
    <h1 
      v-if="type === 'title'"
      :class="textClasses"
      v-animate:500="animation"
    >
      {{ text }}
    </h1>
    
    <h2 
      v-else-if="type === 'subtitle'"
      :class="textClasses"
      v-animate:700="animation"
    >
      {{ text }}
    </h2>
    
    <p 
      v-else
      :class="textClasses"
      v-animate:900="animation"
    >
      {{ text }}
    </p>
  </div>
</template>

<script>
export default {
  name: 'AnimatedText',
  props: {
    text: {
      type: String,
      required: true
    },
    type: {
      type: String,
      default: 'paragraph',
      validator: (value) => ['title', 'subtitle', 'paragraph'].includes(value)
    },
    animation: {
      type: String,
      default: 'fadeInUp'
    },
    gradient: {
      type: Boolean,
      default: false
    },
    center: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    textClasses() {
      return [
        {
          'text-gradient': this.gradient,
          'text-center': this.center,
          'text-4xl md:text-5xl lg:text-6xl font-bold mb-4': this.type === 'title',
          'text-2xl md:text-3xl lg:text-4xl font-semibold mb-3': this.type === 'subtitle',
          'text-base md:text-lg leading-relaxed': this.type === 'paragraph'
        }
      ]
    }
  }
}
</script>

<style scoped>
.animated-text-container {
  opacity: 0;
}

.text-gradient {
  background: linear-gradient(135deg, #3B82F6, #8B5CF6, #06B6D4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Fallback untuk browser yang tidak support background-clip */
@supports not (-webkit-background-clip: text) {
  .text-gradient {
    background: none;
    color: #3B82F6;
  }
}
</style>