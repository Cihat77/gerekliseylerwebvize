<template>
  <div class="similar-products-section">
    
    <div class="section-header">
      <h2 class="section-title">BENZER ÜRÜNLER</h2>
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

      <div class="products-container" ref="productsContainer" @scroll="checkScroll">
        <div 
          v-for="product in similarProducts" 
          :key="product.id"
          class="product-showcase"
        >
          
          <!-- Ürün Resim Container -->
          <div class="showcase-image-container">
            <!-- Etiketler -->
            <div class="showcase-labels">
              <span v-if="product.discount" class="label discount">%{{ product.discount }}</span>
              <span v-if="product.isNew" class="label new">Yeni</span>
            </div>

            <!-- Resim -->
            <div class="showcase-image">
              <a :href="`/urun/${product.id}`">
                <img :src="product.image" :alt="product.name">
              </a>
            </div>
          </div>

          <!-- Ürün İçerik -->
          <div class="showcase-content">
            <div class="showcase-brand">
              <a :href="`/marka/${product.brandSlug}`">{{ product.brand }}</a>
            </div>

            <div class="showcase-title">
              <a :href="`/urun/${product.id}`">{{ product.name }}</a>
            </div>

            <div class="showcase-price">
              <div class="price-new">{{ product.price }}</div>
              <div v-if="product.oldPrice" class="price-old">{{ product.oldPrice }}</div>
            </div>

            <div class="showcase-buttons">
              <button class="add-to-cart-button" @click="addToCart(product.id)">
                Sepete Ekle
              </button>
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
</template>

<script setup>
import { ref, onMounted } from 'vue'

const productsContainer = ref(null)
const canScrollLeft = ref(false)
const canScrollRight = ref(true)

const similarProducts = ref([
  {
    id: 1,
    name: 'Spider-Man - Kuantum Macerası',
    brand: 'Marmara Çizgi',
    brandSlug: 'marmara-cizgi',
    price: '200,00 TL',
    oldPrice: '250,00 TL',
    discount: 20,
    isNew: true,
    image: '/benzer/benzer1.png'
  },
  {
    id: 2,
    name: 'Ultimate X-Men 1 Korku Ve Nefret',
    brand: 'Arkabahçe',
    brandSlug: 'arkabahce',
    price: '320,00 TL',
    oldPrice: '400,00 TL',
    discount: 20,
    isNew: true,
    image: '/benzer/benzer2.png'
  },
  {
    id: 3,
    name: 'Deadpool Marvel Evreni\'ni Tekrar Öldürüyor',
    brand: 'Jbc Yayıncılık',
    brandSlug: 'jbc-yayincilik',
    price: '260,00 TL',
    oldPrice: '325,00 TL',
    discount: 20,
    isNew: true,
    image: '/benzer/benzer3.png'
  },
  {
    id: 4,
    name: 'Ultimate Evreni Başlangıç',
    brand: 'Arkabahçe',
    brandSlug: 'arkabahce',
    price: '392,00 TL',
    oldPrice: '490,00 TL',
    discount: 20,
    isNew: true,
    image: '/benzer/benzer4.png'
  },
  {
    id: 5,
    name: 'Amazing Spider-Man Vol.5 Cilt: 9',
    brand: 'Marmara Çizgi',
    brandSlug: 'marmara-cizgi',
    price: '280,00 TL',
    oldPrice: '350,00 TL',
    discount: 20,
    isNew: true,
    image: '/benzer/benzer5.png'
  },
  {
    id: 6,
    name: 'Venom Alternatif Dünyada',
    brand: 'Marmara Çizgi',
    brandSlug: 'marmara-cizgi',
    price: '260,00 TL',
    oldPrice: '325,00 TL',
    discount: 20,
    isNew: false,
    image: '/benzer/benzer1.png'
  },
  {
    id: 7,
    name: 'Marvel Rivals #1',
    brand: 'Marmara Çizgi',
    brandSlug: 'marmara-cizgi',
    price: '116,00 TL',
    oldPrice: '145,00 TL',
    discount: 20,
    isNew: false,
    image: '/benzer/benzer2.png'
  },
  {
    id: 8,
    name: 'Marvel Yaz Özel Sayısı',
    brand: 'Marmara Çizgi',
    brandSlug: 'marmara-cizgi',
    price: '116,00 TL',
    oldPrice: '145,00 TL',
    discount: 20,
    isNew: false,
    image: '/benzer/benzer3.png'
  },
  {
    id: 9,
    name: 'Deadpool: Savaş Sanatı',
    brand: 'Jbc Yayıncılık',
    brandSlug: 'jbc-yayincilik',
    price: '200,00 TL',
    oldPrice: '250,00 TL',
    discount: 20,
    isNew: false,
    image: '/benzer/benzer4.png'
  },
  {
    id: 10,
    name: 'Spider-men Çifte Bela Cilt 3',
    brand: 'Marmara Çizgi',
    brandSlug: 'marmara-cizgi',
    price: '68,00 TL',
    oldPrice: '80,00 TL',
    discount: 15,
    isNew: false,
    image: '/benzer/benzer5.png'
  }
])

const scrollLeft = () => {
  if (productsContainer.value) {
    productsContainer.value.scrollBy({ left: -500, behavior: 'smooth' })
  }
}

const scrollRight = () => {
  if (productsContainer.value) {
    productsContainer.value.scrollBy({ left: 500, behavior: 'smooth' })
  }
}

const checkScroll = () => {
  if (productsContainer.value) {
    const { scrollLeft, scrollWidth, clientWidth } = productsContainer.value
    canScrollLeft.value = scrollLeft > 10
    canScrollRight.value = scrollLeft < scrollWidth - clientWidth - 10
  }
}

const addToCart = (productId) => {
  console.log('Ürün sepete eklendi:', productId)
}

onMounted(() => {
  checkScroll()
  if (productsContainer.value) {
    productsContainer.value.addEventListener('scroll', checkScroll)
  }
})
</script>

<style scoped>
.similar-products-section {
  margin: 50px 0;
  padding: 0;
}

.section-header {
  text-align: center;
  margin-bottom: 30px;
  position: relative;
}

.section-header::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 1px;
  background: #e0e0e0;
  z-index: 0;
}

.section-title {
  display: inline-block;
  background: #f5f5f5;
  padding: 0 30px;
  font-size: 20px;
  font-weight: bold;
  color: #333;
  text-transform: uppercase;
  letter-spacing: 1px;
  position: relative;
  z-index: 1;
}

.products-slider {
  position: relative;
  padding: 0 50px;
}

.products-container {
  display: flex;
  gap: 15px;
  overflow-x: auto;
  scroll-behavior: smooth;
  padding: 20px 0;
  scrollbar-width: none;
}

.products-container::-webkit-scrollbar {
  display: none;
}

.slider-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: white;
  border: 1px solid #e0e0e0;
  cursor: pointer;
  z-index: 10;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: #666;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.slider-arrow:hover:not(:disabled) {
  background-color: #e91e63;
  border-color: #e91e63;
  color: white;
}

.slider-arrow:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.slider-arrow.prev {
  left: 0;
}

.slider-arrow.next {
  right: 0;
}

/* PRODUCT SHOWCASE */
.product-showcase {
  flex: 0 0 230px;
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.3s;
}

.product-showcase:hover {
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transform: translateY(-3px);
}

/* IMAGE CONTAINER */
.showcase-image-container {
  position: relative;
  background: #f8f8f8;
}

.showcase-labels {
  position: absolute;
  top: 10px;
  left: 10px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  z-index: 2;
}

.label {
  padding: 5px 10px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: bold;
  color: white;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.label.discount {
  background-color: #f44336;
}

.label.new {
  background-color: #4caf50;
}

.showcase-image {
  width: 100%;
  height: 280px;
  overflow: hidden;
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
  transition: transform 0.3s;
}

.product-showcase:hover .showcase-image img {
  transform: scale(1.05);
}

/* CONTENT */
.showcase-content {
  padding: 15px;
}

.showcase-brand {
  margin-bottom: 8px;
}

.showcase-brand a {
  font-size: 12px;
  color: #e91e63;
  text-decoration: none;
  font-weight: 600;
  transition: opacity 0.3s;
}

.showcase-brand a:hover {
  opacity: 0.7;
}

.showcase-title {
  margin-bottom: 12px;
  min-height: 40px;
}

.showcase-title a {
  font-size: 14px;
  color: #333;
  text-decoration: none;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  transition: color 0.3s;
}

.showcase-title a:hover {
  color: #e91e63;
}

.showcase-price {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 15px;
}

.price-new {
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.price-old {
  font-size: 14px;
  color: #999;
  text-decoration: line-through;
}

.showcase-buttons {
  width: 100%;
}

.add-to-cart-button {
  width: 100%;
  padding: 10px;
  background-color: #e91e63;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 14px;
  font-weight: bold;
  transition: all 0.3s;
}

.add-to-cart-button:hover {
  background-color: #c2185b;
}

/* RESPONSIVE */
@media (max-width: 768px) {
  .products-slider {
    padding: 0 15px;
  }

  .slider-arrow {
    display: none;
  }

  .product-showcase {
    flex: 0 0 180px;
  }

  .showcase-image {
    height: 220px;
  }
}
</style>