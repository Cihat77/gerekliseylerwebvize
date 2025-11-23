<template>
  <div class="featured-products-section">
    <div class="featured-container">
      
      <div class="section-header">
        <h2>BU ÜRÜNLERE BAKMADAN GİTMEYİN !!!</h2>
      </div>

      <div class="products-slider">
        <button 
          class="slider-arrow prev" 
          @click="scrollLeft" 
          v-if="canScrollLeft"
          :disabled="!canScrollLeft"
        >
          <i class="fas fa-angle-left"></i>
        </button>

        <div class="products-carousel" ref="productsCarousel" @scroll="checkScroll">
          <div 
            v-for="product in featuredProducts" 
            :key="product.id"
            class="featured-item"
          >
            
            <div class="featured-showcase">
              <!-- Ürün Resmi -->
              <div class="showcase-image-container">
                <div class="showcase-image">
                  <a :href="`/urun/${product.slug}`">
                    <img :src="product.image" :alt="product.name">
                  </a>
                </div>
              </div>

              <!-- Ürün İçeriği -->
              <div class="showcase-content">
                <!-- Marka -->
                <div class="showcase-brand">
                  <a :href="`/marka/${product.brandSlug}`">{{ product.brand }}</a>
                </div>

                <!-- Ürün Adı -->
                <div class="showcase-name">
                  <a :href="`/urun/${product.slug}`">{{ product.name }}</a>
                </div>

                <!-- İncele Butonu -->
                <div class="showcase-button">
                  <a :href="`/urun/${product.slug}`">İNCELE</a>
                </div>
              </div>
            </div>

          </div>
        </div>

        <button 
          class="slider-arrow next" 
          @click="scrollRight" 
          v-if="canScrollRight"
          :disabled="!canScrollRight"
        >
          <i class="fas fa-angle-right"></i>
        </button>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const productsCarousel = ref(null)
const canScrollLeft = ref(false)
const canScrollRight = ref(true)

const featuredProducts = ref([
  {
    id: 1,
    slug: 'ouran-high-school-host-club-complete-box-set-1',
    brand: 'Viz Media',
    brandSlug: 'viz-media',
    name: 'Dragon Ball Z Complete Box Set: Vols. 1-26 with Premium',
    image: '/kampanya/kampanya1.png'
  },
  {
    id: 2,
    slug: 'lone-sloane-boxed-set-graphic-novel',
    brand: 'Titan Books',
    brandSlug: 'titan-books',
    name: 'Lone Sloane Boxed Set',
    image: '/kampanya/kampanya2.png'
  },
  {
    id: 3,
    slug: 'that-time-i-got-reincarnated-as-a-slime',
    brand: 'Kodansha',
    brandSlug: 'kodansha-comics',
    name: 'That Time I Got Reincarnated as a Slime Season 1 Part 1 Manga Box Set',
    image: '/kampanya/kampanya3.png'
  },
  {
    id: 4,
    slug: 'demon-slayer-complete-box-set',
    brand: 'Viz Media',
    brandSlug: 'viz-media',
    name: 'Demon Slayer Complete Box Set',
    image: '/kampanya/kampanya4.png'
  },
  {
    id: 5,
    slug: 'promised-neverland-box',
    brand: 'Viz Media',
    brandSlug: 'viz-media',
    name: 'The Promised Neverland Complete Box Set',
    image: '/kampanya/kampanya5.png'
  }
])

const scrollLeft = () => {
  if (productsCarousel.value) {
    productsCarousel.value.scrollBy({ left: -productsCarousel.value.offsetWidth, behavior: 'smooth' })
  }
}

const scrollRight = () => {
  if (productsCarousel.value) {
    productsCarousel.value.scrollBy({ left: productsCarousel.value.offsetWidth, behavior: 'smooth' })
  }
}

const checkScroll = () => {
  if (productsCarousel.value) {
    const { scrollLeft, scrollWidth, clientWidth } = productsCarousel.value
    canScrollLeft.value = scrollLeft > 10
    canScrollRight.value = scrollLeft < scrollWidth - clientWidth - 10
  }
}

onMounted(() => {
  checkScroll()
})
</script>

<style scoped>
.featured-products-section {
  width: 100%;
  background-color: #2b2b2b;
  padding: 50px 0;
}

.featured-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 30px;
}

/* SECTION HEADER */
.section-header {
  text-align: center;
  margin-bottom: 30px;
}

.section-header h2 {
  font-size: 24px;
  font-weight: bold;
  color: white;
  text-transform: uppercase;
  letter-spacing: 1px;
  display: inline-block;
  position: relative;
  padding-bottom: 15px;
}

.section-header h2::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 3px;
  background-color: #e91e63;
}

/* PRODUCTS SLIDER */
.products-slider {
  position: relative;
  background: linear-gradient(135deg, #e91e63 0%, #f50057 100%);
  border-radius: 12px;
  padding: 40px 60px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

.products-carousel {
  display: flex;
  overflow-x: hidden;
  scroll-behavior: smooth;
  gap: 0;
  scrollbar-width: none;
}

.products-carousel::-webkit-scrollbar {
  display: none;
}

.featured-item {
  flex: 0 0 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 350px;
}

.featured-showcase {
  display: flex;
  align-items: center;
  gap: 50px;
  width: 100%;
  max-width: 800px;
}

/* ÜRÜN RESMİ */
.showcase-image-container {
  flex: 0 0 280px;
}

.showcase-image {
  width: 280px;
  height: 280px;
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
  transition: transform 0.3s;
}

.showcase-image:hover {
  transform: scale(1.03);
}

.showcase-image a {
  display: block;
  width: 100%;
  height: 100%;
}

.showcase-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* ÜRÜN İÇERİĞİ */
.showcase-content {
  flex: 1;
  color: white;
}

.showcase-brand {
  margin-bottom: 15px;
}

.showcase-brand a {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  font-weight: 600;
  transition: opacity 0.3s;
}

.showcase-brand a:hover {
  opacity: 0.8;
}

.showcase-name {
  margin-bottom: 25px;
}

.showcase-name a {
  font-size: 20px;
  color: white;
  text-decoration: none;
  line-height: 1.5;
  display: block;
  transition: opacity 0.3s;
  font-weight: 500;
}

.showcase-name a:hover {
  opacity: 0.9;
}

.showcase-button a {
  display: inline-block;
  padding: 12px 45px;
  background-color: white;
  color: #e91e63;
  text-decoration: none;
  font-size: 15px;
  font-weight: bold;
  letter-spacing: 1px;
  border-radius: 5px;
  transition: all 0.3s;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.showcase-button a:hover {
  background-color: #f5f5f5;
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.3);
}

/* SLIDER ARROWS */
.slider-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.95);
  border: none;
  cursor: pointer;
  z-index: 10;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  color: #e91e63;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.slider-arrow:hover:not(:disabled) {
  background-color: white;
  transform: translateY(-50%) scale(1.08);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.3);
}

.slider-arrow:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.slider-arrow.prev {
  left: 10px;
}

.slider-arrow.next {
  right: 10px;
}

/* RESPONSIVE */
@media (max-width: 1024px) {
  .featured-showcase {
    flex-direction: column;
    gap: 30px;
    text-align: center;
  }

  .showcase-image-container {
    flex: 0 0 auto;
  }
}

@media (max-width: 768px) {
  .featured-products-section {
    padding: 30px 0;
  }

  .featured-container {
    padding: 0 20px;
  }

  .products-slider {
    padding: 30px 45px;
  }

  .featured-item {
    min-height: 450px;
  }

  .showcase-image {
    width: 240px;
    height: 240px;
  }

  .showcase-image-container {
    flex: 0 0 240px;
  }

  .section-header h2 {
    font-size: 20px;
  }

  .showcase-brand a {
    font-size: 14px;
  }

  .showcase-name a {
    font-size: 17px;
  }

  .slider-arrow {
    width: 38px;
    height: 38px;
    font-size: 18px;
  }
}

@media (max-width: 480px) {
  .products-slider {
    padding: 25px 35px;
  }

  .showcase-image {
    width: 200px;
    height: 200px;
  }

  .showcase-image-container {
    flex: 0 0 200px;
  }

  .section-header h2 {
    font-size: 16px;
  }

  .showcase-button a {
    padding: 10px 35px;
    font-size: 13px;
  }
}
</style>