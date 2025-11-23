<template>
  <div class="hero-slider">
    <div class="slider-wrapper">
      
      <!-- Slider Container -->
      <div class="slider-container">
        <Transition :name="transitionName" mode="out-in">
          <div :key="currentSlide" class="slider-slide">
            <img 
              :src="slides[currentSlide].image" 
              :alt="slides[currentSlide].alt"
              class="slider-image"
              @error="handleImageError"
            >
          </div>
        </Transition>

        <!-- Navigation Arrows -->
        <button 
          class="slider-arrow prev" 
          @click="previousSlide"
          aria-label="Önceki"
        >
          <i class="fas fa-chevron-left"></i>
        </button>
        
        <button 
          class="slider-arrow next" 
          @click="nextSlide"
          aria-label="Sonraki"
        >
          <i class="fas fa-chevron-right"></i>
        </button>

        <!-- Dots Navigation -->
        <div class="slider-dots">
          <button
            v-for="(slide, index) in slides"
            :key="index"
            :class="['dot', { active: currentSlide === index }]"
            @click="goToSlide(index)"
            :aria-label="`Slide ${index + 1}`"
          ></button>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  slides: {
    type: Array,
    required: true
  },
  autoplay: {
    type: Boolean,
    default: true
  },
  interval: {
    type: Number,
    default: 4000
  }
})

const currentSlide = ref(0)
const transitionName = ref('slide-left')
let autoplayInterval = null

const nextSlide = () => {
  transitionName.value = 'slide-left'
  currentSlide.value = (currentSlide.value + 1) % props.slides.length
  resetAutoplay()
}

const previousSlide = () => {
  transitionName.value = 'slide-right'
  currentSlide.value = currentSlide.value === 0 
    ? props.slides.length - 1 
    : currentSlide.value - 1
  resetAutoplay()
}

const goToSlide = (index) => {
  transitionName.value = index > currentSlide.value ? 'slide-left' : 'slide-right'
  currentSlide.value = index
  resetAutoplay()
}

const handleImageError = (e) => {
  console.error('Slider resmi yüklenemedi:', e.target.src)
}

const startAutoplay = () => {
  if (props.autoplay && props.slides.length > 1) {
    autoplayInterval = setInterval(() => {
      nextSlide()
    }, props.interval)
  }
}

const stopAutoplay = () => {
  if (autoplayInterval) {
    clearInterval(autoplayInterval)
    autoplayInterval = null
  }
}

const resetAutoplay = () => {
  stopAutoplay()
  startAutoplay()
}

onMounted(() => {
  startAutoplay()
})

onUnmounted(() => {
  stopAutoplay()
})
</script>

<style scoped>
.hero-slider {
  width: 100%;
  background-color: #2b2b2b; /* GRİ ARKA PLAN */
  padding: 0;
  margin: 0;
}

.slider-wrapper {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 30px;
  background-color: #2b2b2b; /* GRİ ARKA PLAN */
}

.slider-container {
  position: relative;
  width: 100%;
  height: 500px;
  overflow: hidden;
  background-color: #2b2b2b; /* GRİ ARKA PLAN - Resim yüklenmeden önce görünür */
  border-radius: 0;
}

.slider-slide {
  width: 100%;
  height: 100%;
  background-color: #2b2b2b; /* GRİ ARKA PLAN */
}

.slider-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* Navigation Arrows */
.slider-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 50px;
  height: 50px;
  background-color: rgba(255, 255, 255, 0.3);
  border: none;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: white;
  transition: all 0.3s;
  z-index: 10;
  backdrop-filter: blur(5px);
}

.slider-arrow:hover {
  background-color: rgba(233, 30, 99, 0.9);
  transform: translateY(-50%) scale(1.1);
}

.slider-arrow.prev {
  left: 20px;
}

.slider-arrow.next {
  right: 20px;
}

/* Dots Navigation */
.slider-dots {
  position: absolute;
  bottom: 25px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 10px;
  z-index: 10;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.5);
  border: 2px solid rgba(255, 255, 255, 0.8);
  cursor: pointer;
  transition: all 0.3s;
  padding: 0;
}

.dot:hover {
  background-color: rgba(255, 255, 255, 0.8);
  transform: scale(1.2);
}

.dot.active {
  background-color: #e91e63;
  border-color: #e91e63;
  width: 35px;
  border-radius: 5px;
}

/* Slide Transitions */
.slide-left-enter-active,
.slide-left-leave-active,
.slide-right-enter-active,
.slide-right-leave-active {
  transition: all 0.5s ease-in-out;
}

.slide-left-enter-from {
  transform: translateX(100%);
  opacity: 0;
}

.slide-left-leave-to {
  transform: translateX(-100%);
  opacity: 0;
}

.slide-right-enter-from {
  transform: translateX(-100%);
  opacity: 0;
}

.slide-right-leave-to {
  transform: translateX(100%);
  opacity: 0;
}

/* Responsive */
@media (max-width: 1024px) {
  .slider-container {
    height: 400px;
  }
  
  .slider-wrapper {
    padding: 0 20px;
  }
}

@media (max-width: 768px) {
  .slider-container {
    height: 350px;
  }

  .slider-wrapper {
    padding: 0 20px;
  }

  .slider-arrow {
    width: 40px;
    height: 40px;
    font-size: 16px;
  }

  .slider-arrow.prev {
    left: 15px;
  }

  .slider-arrow.next {
    right: 15px;
  }

  .slider-dots {
    bottom: 20px;
    gap: 8px;
  }

  .dot {
    width: 8px;
    height: 8px;
  }

  .dot.active {
    width: 28px;
  }
}

@media (max-width: 480px) {
  .slider-container {
    height: 250px;
  }

  .slider-wrapper {
    padding: 0 15px;
  }

  .slider-arrow {
    width: 35px;
    height: 35px;
    font-size: 14px;
  }

  .slider-arrow.prev {
    left: 10px;
  }

  .slider-arrow.next {
    right: 10px;
  }
}
</style>