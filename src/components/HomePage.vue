<template>
  <div class="home-page">
    
    <!-- Hero Slider -->
    <Slider :slides="heroSlides" :autoplay="true" :interval="5000" />

    <!-- Ana İçerik -->
    <div class="home-content">
      
      <!-- Öne Çıkan Ürünler Bölümü -->
      <section class="featured-products">
        <div class="container">
          <h2 class="section-title">ÖNE ÇIKAN ÜRÜNLER</h2>
          
          <div class="products-grid">
            <ProductCard
              v-for="product in featuredProducts"
              :key="product.id"
              :product="product"
              @add-to-cart="addToCart"
            />
          </div>
        </div>
      </section>

      <!-- Kategoriler Bölümü -->
      <section class="categories-section">
        <div class="container">
          <h2 class="section-title">KATEGORİLER</h2>
          
          <div class="categories-grid">
            <a 
              v-for="category in categories" 
              :key="category.id"
              :href="category.url"
              class="category-card"
            >
              <img :src="category.image" :alt="category.name">
              <h3>{{ category.name }}</h3>
            </a>
          </div>
        </div>
      </section>

      <!-- Kampanyalar Bölümü -->
      <section class="campaigns-section">
        <div class="container">
          <h2 class="section-title">KAMPANYALAR</h2>
          
          <div class="campaigns-grid">
            <div class="campaign-banner large">
              <img src="/campaign1.jpg" alt="Kampanya 1">
            </div>
            <div class="campaign-banner">
              <img src="/campaign2.jpg" alt="Kampanya 2">
            </div>
            <div class="campaign-banner">
              <img src="/campaign3.jpg" alt="Kampanya 3">
            </div>
          </div>
        </div>
      </section>

    </div>
    
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useCartStore } from '@/stores/cartStore'
import Slider from '@/components/Slider.vue'
import ProductCard from '@/components/ProductCard.vue'

const cartStore = useCartStore()

// Hero Slider Verileri
const heroSlides = ref([
  {
    image: '/slider1.png',
    alt: 'Bungou Stray Dogs',
    title: 'Bungou Stray Dogs',
    description: 'Yeni Ciltler Geldi!',
    buttonText: 'Hemen İncele'
  },
  {
    image: '/slider2.png',
    alt: 'Manga Koleksiyonu',
    title: 'Manga Koleksiyonu',
    description: '%20 İndirim Fırsatı',
    buttonText: 'Keşfet'
  },
  {
    image: '/slider3.png',
    alt: 'Çizgi Roman',
    title: 'Çizgi Roman Dünyası',
    description: 'En Yeni Seriler',
    buttonText: 'Alışverişe Başla'
  },
  {
    image: '/slider4.png',
    alt: 'Action Figure',
    title: 'Action Figure',
    description: 'Koleksiyonunuzu Tamamlayın',
    buttonText: 'Görüntüle'
  },
  {
    image: '/slider5.png',
    alt: 'Heykel & Figür',
    title: 'Heykel & Figür',
    description: 'Özel Tasarımlar',
    buttonText: 'İncele'
  }
])

// Öne Çıkan Ürünler
const featuredProducts = ref([
  {
    id: 1,
    name: 'Annihilation 1-2-3 (3 Kitap Tam Set)',
    brand: 'Gerekli Şeyler',
    price: '750,00',
    oldPrice: '900,00',
    image: '/cizgiroman1.png',
    discount: 20,
    isNew: true
  },
  {
    id: 2,
    name: 'Spider-Man - Kuantum Macerası',
    brand: 'Marmara Çizgi',
    price: '200,00',
    oldPrice: '250,00',
    image: '/cizgiroman2.png',
    discount: 20,
    isNew: true
  },
  // Daha fazla ürün eklenebilir
])

// Kategoriler
const categories = ref([
  {
    id: 1,
    name: 'Çizgi Roman',
    url: '/kategori/cizgi-roman',
    image: '/category-comic.jpg'
  },
  {
    id: 2,
    name: 'Manga',
    url: '/kategori/manga',
    image: '/category-manga.jpg'
  },
  {
    id: 3,
    name: 'Heykel - Figür',
    url: '/kategori/heykel-figur',
    image: '/category-figure.jpg'
  },
  {
    id: 4,
    name: 'Action Figure',
    url: '/kategori/action-figure',
    image: '/category-action.jpg'
  }
])

// Sepete Ekle
const addToCart = (product) => {
  cartStore.addItem(product)
  console.log('Ürün sepete eklendi:', product.name)
}
</script>

<style scoped>
.home-page {
  width: 100%;
}

.home-content {
  background-color: #f5f5f5;
}

/* Container */
.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 30px;
}

/* Section Title */
.section-title {
  font-size: 32px;
  font-weight: bold;
  color: #333;
  text-align: center;
  margin-bottom: 40px;
  position: relative;
  padding-bottom: 15px;
}

.section-title::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 4px;
  background-color: #e91e63;
}

/* Öne Çıkan Ürünler */
.featured-products {
  padding: 60px 0;
  background-color: white;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 30px;
}

/* Kategoriler */
.categories-section {
  padding: 60px 0;
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 25px;
}

.category-card {
  position: relative;
  overflow: hidden;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: all 0.3s;
  text-decoration: none;
  display: block;
}

.category-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.category-card img {
  width: 100%;
  height: 300px;
  object-fit: cover;
  display: block;
}

.category-card h3 {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
  color: white;
  padding: 30px 20px 20px;
  margin: 0;
  font-size: 20px;
  font-weight: bold;
}

/* Kampanyalar */
.campaigns-section {
  padding: 60px 0;
  background-color: white;
}

.campaigns-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.campaign-banner {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: all 0.3s;
  cursor: pointer;
}

.campaign-banner.large {
  grid-row: span 2;
}

.campaign-banner:hover {
  transform: scale(1.02);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.campaign-banner img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* Responsive */
@media (max-width: 1024px) {
  .products-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .categories-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .container {
    padding: 0 20px;
  }

  .section-title {
    font-size: 26px;
    margin-bottom: 30px;
  }

  .featured-products,
  .categories-section,
  .campaigns-section {
    padding: 40px 0;
  }

  .products-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }

  .categories-grid {
    grid-template-columns: 1fr;
  }

  .campaigns-grid {
    grid-template-columns: 1fr;
  }

  .campaign-banner.large {
    grid-row: span 1;
  }
}

@media (max-width: 480px) {
  .products-grid {
    grid-template-columns: 1fr;
  }
}
</style>