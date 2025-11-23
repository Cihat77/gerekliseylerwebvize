<template>
  <div class="home-view">
    
    <!-- Hero Slider -->
    <Slider :slides="heroSlides" :autoplay="true" :interval="4000" />

    <!-- Kategori Bannerları -->
    <section class="category-banners">
      <div class="banners-container">
        <a 
          v-for="banner in categoryBanners" 
          :key="banner.id"
          :href="banner.url"
          class="banner-item"
        >
          <img :src="banner.image" :alt="banner.title">
          <div class="banner-overlay">
            <h3>{{ banner.title }}</h3>
          </div>
        </a>
      </div>
    </section>

    <!-- Featured Products / Kampanyalar -->
    <FeaturedProducts />
    
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Slider from '@/components/Slider.vue'
import FeaturedProducts from '@/components/FeaturedProducts.vue'

// Hero Slider - 10 Resim
const heroSlides = ref([
  { image: '/slider1.png', alt: 'Slider 1' },
  { image: '/slider2.png', alt: 'Slider 2' },
  { image: '/slider3.png', alt: 'Slider 3' },
  { image: '/slider4.png', alt: 'Slider 4' },
  { image: '/slider5.png', alt: 'Slider 5' },
  { image: '/slider6.png', alt: 'Slider 6' },
  { image: '/slider7.png', alt: 'Slider 7' },
  { image: '/slider8.png', alt: 'Slider 8' },
  { image: '/slider9.png', alt: 'Slider 9' },
  { image: '/slider10.png', alt: 'Slider 10' }
])

// Kategori Bannerları
const categoryBanners = ref([
  {
    id: 1,
    title: 'ART BOOKS',
    url: '/kategori/art-books',
    image: '/resim1.png'
  },
  {
    id: 2,
    title: 'ÇİZGİ ROMAN',
    url: '/kategori/cizgi-roman',
    image: '/resim2.png'
  },
  {
    id: 3,
    title: 'MANGA',
    url: '/kategori/manga',
    image: '/resim3.png'
  },
  {
    id: 4,
    title: 'HEYKEL-FİGÜR',
    url: '/kategori/heykel-figur',
    image: '/resim4.png'
  }
])
</script>

<style scoped>
.home-view {
  width: 100%;
  background-color: #2b2b2b;
}

/* KATEGORİ BANNERLARI */
.category-banners {
  width: 100%;
  background-color: #2b2b2b;
  padding: 20px 0;
}

.banners-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 30px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.banner-item {
  position: relative;
  display: block;
  overflow: hidden;
  border-radius: 8px;
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
  transition: all 0.3s ease;
}

.banner-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.6);
}

.banner-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.5s ease;
  aspect-ratio: 16/9;
}

.banner-item:hover img {
  transform: scale(1.05);
}

.banner-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.9), transparent);
  padding: 40px 20px 20px;
  transition: all 0.3s ease;
  z-index: 3;
}

.banner-item:hover .banner-overlay {
  background: linear-gradient(to top, rgba(233, 30, 99, 0.95), rgba(0, 0, 0, 0.3));
}

.banner-overlay h3 {
  color: white;
  font-size: 20px;
  font-weight: bold;
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  text-align: center;
  text-shadow: 2px 2px 6px rgba(0, 0, 0, 0.8);
}

/* RESPONSIVE */
@media (max-width: 1024px) {
  .banners-container {
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
  }
}

@media (max-width: 768px) {
  .category-banners {
    padding: 15px 0;
  }

  .banners-container {
    padding: 0 20px;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  .banner-overlay h3 {
    font-size: 16px;
  }
}

@media (max-width: 480px) {
  .banners-container {
    padding: 0 15px;
    grid-template-columns: 1fr;
    gap: 10px;
  }
}
</style>