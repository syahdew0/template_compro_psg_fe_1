<template>
  <div class="particle-container">
    <!-- Particles Background -->
    <Particles
      id="tsparticles"
      :particlesInit="particlesInit"
      :particlesLoaded="particlesLoaded"
      :options="particleOptions"
    />
    
    <!-- Content Over Particles -->
    <div class="content-overlay">
      <slot></slot>
    </div>
  </div>
</template>

<script>
import { loadSlim } from "@tsparticles/slim";

export default {
  name: 'ParticleBackground',
  props: {
    theme: {
      type: String,
      default: 'default',
      validator: (value) => ['default', 'tech', 'elegant'].includes(value)
    }
  },
  computed: {
    particleOptions() {
      const themes = {
        default: {
          background: {
            color: {
              value: "black"
            }
          },
          fpsLimit: 120,
          interactivity: {
            events: {
              onClick: {
                enable: false,
                mode: "push"
              },
              onHover: {
                enable: true,
                mode: "repulse"
              },
              resize: true
            },
            modes: {
              push: {
                quantity: 4
              },
              repulse: {
                distance: 200,
                duration: 0.4
              }
            }
          },
          particles: {
            color: {
              value: ["#3B82F6", "#8B5CF6", "#06B6D4"]
            },
            links: {
              color: "#3B82F6",
              distance: 150,
              enable: true,
              opacity: 0.3,
              width: 1
            },
            collisions: {
              enable: false
            },
            move: {
              directions: "none",
              enable: true,
              outModes: {
                default: "bounce"
              },
              random: false,
              speed: 2,
              straight: false
            },
            number: {
              density: {
                enable: true,
                area: 800
              },
              value: 60
            },
            opacity: {
              value: 0.5
            },
            shape: {
              type: "circle"
            },
            size: {
              value: { min: 1, max: 5 }
            }
          },
          detectRetina: true
        },
        
        tech: {
          background: {
            color: {
              value: "transparent"
            }
          },
          fpsLimit: 120,
          interactivity: {
            events: {
              onClick: {
                enable: false
              },
              onHover: {
                enable: true,
                mode: "connect"
              },
              resize: true
            },
            modes: {
              connect: {
                distance: 80,
                links: {
                  opacity: 0.5
                },
                radius: 60
              }
            }
          },
          particles: {
            color: {
              value: ["#00ff00", "#0099ff", "#ff0099"]
            },
            links: {
              color: "#00ff00",
              distance: 100,
              enable: true,
              opacity: 0.4,
              width: 2
            },
            collisions: {
              enable: false
            },
            move: {
              directions: "none",
              enable: true,
              outModes: {
                default: "out"
              },
              random: true,
              speed: 3,
              straight: false
            },
            number: {
              density: {
                enable: true,
                area: 600
              },
              value: 80
            },
            opacity: {
              value: 0.7
            },
            shape: {
              type: "circle"
            },
            size: {
              value: { min: 2, max: 6 }
            }
          },
          detectRetina: true
        },
        
        elegant: {
          background: {
            color: {
              value: "transparent"
            }
          },
          fpsLimit: 120,
          interactivity: {
            events: {
              onClick: {
                enable: false
              },
              onHover: {
                enable: false
              },
              resize: true
            }
          },
          particles: {
            color: {
              value: ["#FFD700", "#FFA500", "#FF69B4"]
            },
            links: {
              enable: false
            },
            move: {
              direction: "top",
              enable: true,
              outModes: {
                default: "out"
              },
              random: false,
              speed: 1,
              straight: false
            },
            number: {
              density: {
                enable: true,
                area: 1000
              },
              value: 40
            },
            opacity: {
              value: { min: 0.3, max: 0.8 }
            },
            shape: {
              type: "circle"
            },
            size: {
              value: { min: 3, max: 8 }
            }
          },
          detectRetina: true
        }
      };
      
      return themes[this.theme] || themes.default;
    }
  },
  methods: {
    async particlesInit(engine) {
      try {
        // Load only essential features
        await loadSlim(engine);
        console.log("Particles engine loaded successfully");
      } catch (error) {
        console.error("Error loading particles:", error);
      }
    },
    
    particlesLoaded(container) {
      console.log("Particles container loaded", container);
    }
  }
}
</script>

<style scoped>
.particle-container {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 100vh;
  overflow: hidden;
}

#tsparticles {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: none;
}

.content-overlay {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  #tsparticles {
    opacity: 0.3;
  }
}

@media (prefers-reduced-motion: reduce) {
  #tsparticles {
    display: none;
  }
}
</style>