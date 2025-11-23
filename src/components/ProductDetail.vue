<template>
  <div class="product-detail-page">
    
    <!-- Breadcrumb -->
    <nav class="breadcrumb-nav">
      <div class="container">
        <ol class="breadcrumb-list">
          <li><a href="/">Anasayfa</a></li>
          <li><a href="/kategori/cizgi-roman">ÇİZGİ ROMAN</a></li>
          <li><a href="/kategori/cizgi-roman-turkce">ÇİZGİ ROMAN- TÜRKÇE</a></li>
          <li><a href="/kategori/marvel">Marvel</a></li>
          <li class="active">Annihilation 1-2-3 (3 Kitap Tam Set)</li>
        </ol>
      </div>
    </nav>

    <div class="container">
      <div class="product-detail-container">
        
        <!-- Sol Taraf: Resim Galerisi -->
        <div class="product-left-section">
          
          <!-- Thumbnail'ler -->
          <div class="product-thumbnails">
            <div 
              v-for="(image, index) in productImages" 
              :key="index"
              class="thumbnail-item"
              :class="{ active: selectedImageIndex === index }"
              @click="selectImage(index)"
            >
              <img :src="image.thumb" :alt="`Ürün resmi ${index + 1}`">
            </div>
          </div>

          <!-- Ana Resim (Zoom özellikli) -->
          <div class="product-main-image">
            <div 
              class="image-zoom-container"
              @mousemove="handleMouseMove"
              @mouseleave="handleMouseLeave"
              @mouseenter="showZoom = true"
            >
              <img 
                ref="mainImage"
                :src="productImages[selectedImageIndex].full" 
                alt="Ana ürün resmi"
                class="main-product-image"
              >
              
              <!-- Zoom Lens -->
              <div 
                v-if="showZoom"
                class="zoom-lens"
                :style="lensStyle"
              ></div>
            </div>

            <!-- Zoom Preview -->
            <div 
              v-if="showZoom"
              class="zoom-preview"
              :style="zoomPreviewStyle"
            ></div>
          </div>

        </div>

        <!-- Sağ Taraf: Ürün Bilgileri -->
        <div class="product-right-section">
          
          <!-- Marka -->
          <div class="product-brand">
            <a href="/marka/gerekli-seyler">Gerekli Şeyler</a>
          </div>

          <!-- Ürün Başlığı -->
          <h1 class="product-title">Annihilation 1-2-3 (3 Kitap Tam Set)</h1>

          <!-- Ürün Özellikleri -->
          <div class="product-properties">
            <div class="property-row">
              <span class="property-label">Kategori</span>
              <span class="property-value">
                : <a href="/kategori/marvel">Marvel</a>
              </span>
            </div>

            <div class="property-row">
              <span class="property-label">Stok Kodu</span>
              <span class="property-value">: Annihilation</span>
            </div>

            <div class="property-row">
              <span class="property-label">Stok Durumu</span>
              <span class="property-value stock-available">
                : <strong>Var</strong>
              </span>
            </div>

            <div class="property-row installment-info">
              * 77,41 TL den başlayan taksitlerle!!
            </div>
          </div>

          <!-- Fiyat -->
          <div class="product-price-section">
            <div class="price-display">
              <span class="current-price">750,00 TL</span>
            </div>
          </div>

          <!-- Sepet Butonları -->
          <div class="product-cart-section">
            
            <!-- Miktar Seçici -->
            <div class="quantity-selector">
              <button 
                class="qty-btn decrease" 
                @click="decreaseQuantity"
                :disabled="quantity <= 1"
              >
                −
              </button>
              <input 
                type="text" 
                v-model.number="quantity" 
                class="qty-input"
                @input="validateQuantity"
              >
              <button 
                class="qty-btn increase" 
                @click="increaseQuantity"
              >
                +
              </button>
            </div>

            <!-- Sepete Ekle Butonu -->
            <button class="add-to-cart-btn" @click="addToCart">
              SEPETE EKLE
            </button>

            <!-- Favori Butonu -->
            <button class="favorite-btn" @click="toggleFavorite">
              <i :class="isFavorite ? 'fas fa-heart' : 'far fa-heart'"></i>
            </button>

          </div>

          <!-- Kullanıcı Aksiyonları -->
          <div class="user-actions">
            <button class="action-btn" @click="openPriceAlert">
              <i class="far fa-bell"></i>
              <span>Fiyat Alarmı</span>
            </button>

            <button class="action-btn" @click="openComment">
              <i class="far fa-comment-dots"></i>
              <span>Yorum Yaz</span>
            </button>

            <button class="action-btn" @click="openRecommend">
              <i class="far fa-envelope"></i>
              <span>Tavsiye Et</span>
            </button>

            <div class="share-section">
              <button class="action-btn" @click="toggleShare">
                <i class="fas fa-share-alt"></i>
                <span>Paylaş</span>
              </button>
            </div>
          </div>

        </div>

      </div>

      <!-- Ürün Detay Tabları -->
      <ProductDetailTabs />

      <!-- Benzer Ürünler -->
      <SimilarProducts />
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import ProductDetailTabs from './ProductDetailTabs.vue'
import SimilarProducts from './SimilarProducts.vue'

// Ürün Resimleri
const productImages = ref([
  {
    thumb: '/cizgiroman1.png',
    full: '/cizgiroman1.png'
  },
  {
    thumb: '/cizgiroman2.png',
    full: '/cizgiroman2.png'
  }
])

// State
const selectedImageIndex = ref(0)
const quantity = ref(1)
const isFavorite = ref(false)
const showShare = ref(false)

// Zoom İşlevselliği
const showZoom = ref(false)
const lensPosition = ref({ x: 0, y: 0 })
const mainImage = ref(null)

const selectImage = (index) => {
  selectedImageIndex.value = index
}

const decreaseQuantity = () => {
  if (quantity.value > 1) {
    quantity.value--
  }
}

const increaseQuantity = () => {
  quantity.value++
}

const validateQuantity = () => {
  if (quantity.value < 1) quantity.value = 1
}

const addToCart = () => {
  console.log('Sepete eklendi:', quantity.value)
}

const toggleFavorite = () => {
  isFavorite.value = !isFavorite.value
}

const toggleShare = () => {
  showShare.value = !showShare.value
}

// Zoom işlevleri
const handleMouseMove = (e) => {
  if (!mainImage.value) return

  const rect = e.currentTarget.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top

  lensPosition.value = { x, y }
}

const handleMouseLeave = () => {
  showZoom.value = false
}

const lensStyle = computed(() => {
  const lensSize = 150
  return {
    left: `${lensPosition.value.x - lensSize / 2}px`,
    top: `${lensPosition.value.y - lensSize / 2}px`,
    width: `${lensSize}px`,
    height: `${lensSize}px`
  }
})

const zoomPreviewStyle = computed(() => {
  const zoomFactor = 2
  return {
    backgroundImage: `url(${productImages.value[selectedImageIndex.value].full})`,
    backgroundPosition: `-${lensPosition.value.x * zoomFactor}px -${lensPosition.value.y * zoomFactor}px`,
    backgroundSize: `${zoomFactor * 100}%`
  }
})

// Aksiyonlar
const openPriceAlert = () => {
  console.log('Fiyat alarmı açıldı')
}

const openComment = () => {
  console.log('Yorum formu açıldı')
}

const openRecommend = () => {
  console.log('Tavsiye formu açıldı')
}
</script>

<style scoped>
.product-detail-page {
  background-color: #f5f5f5;
  padding-bottom: 50px;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 30px;
}

/* BREADCRUMB */
.breadcrumb-nav {
  background-color: white;
  padding: 15px 0;
  margin-bottom: 30px;
}

.breadcrumb-list {
  display: flex;
  flex-wrap: wrap;
  list-style: none;
  padding: 0;
  margin: 0;
  font-size: 13px;
  gap: 8px;
}

.breadcrumb-list li {
  display: flex;
  align-items: center;
}

.breadcrumb-list li:not(:last-child)::after {
  content: '/';
  margin-left: 8px;
  color: #999;
}

.breadcrumb-list a {
  color: #666;
  text-decoration: none;
  transition: color 0.3s;
}

.breadcrumb-list a:hover {
  color: #e91e63;
}

.breadcrumb-list .active {
  color: #e91e63;
}

/* PRODUCT DETAIL CONTAINER */
.product-detail-container {
  display: flex;
  gap: 50px;
  margin-bottom: 50px;
  background: white;
  padding: 30px;
  border-radius: 8px;
}

/* SOL TARAF: RESİMLER */
.product-left-section {
  flex: 0 0 55%;
  display: flex;
  gap: 15px;
}

.product-thumbnails {
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 0 0 70px;
}

.thumbnail-item {
  width: 70px;
  height: 70px;
  border: 2px solid #e0e0e0;
  border-radius: 5px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
}

.thumbnail-item.active {
  border-color: #e91e63;
}

.thumbnail-item:hover {
  border-color: #e91e63;
  opacity: 0.8;
}

.thumbnail-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* ANA RESİM VE ZOOM */
.product-main-image {
  flex: 1;
  position: relative;
}

.image-zoom-container {
  position: relative;
  width: 100%;
  height: 600px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
  cursor: crosshair;
}

.main-product-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.zoom-lens {
  position: absolute;
  border: 2px solid #e91e63;
  background-color: rgba(233, 30, 99, 0.1);
  pointer-events: none;
  z-index: 10;
}

.zoom-preview {
  position: absolute;
  top: 0;
  right: -420px;
  width: 400px;
  height: 400px;
  border: 2px solid #e91e63;
  border-radius: 8px;
  background-repeat: no-repeat;
  z-index: 100;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

/* SAĞ TARAF: ÜRÜN BİLGİLERİ */
.product-right-section {
  flex: 1;
}

.product-brand {
  margin-bottom: 10px;
}

.product-brand a {
  color: #e91e63;
  text-decoration: none;
  font-size: 14px;
  font-weight: bold;
  transition: opacity 0.3s;
}

.product-brand a:hover {
  opacity: 0.7;
}

.product-title {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin-bottom: 25px;
  line-height: 1.3;
}

/* ÜRÜN ÖZELLİKLERİ */
.product-properties {
  margin-bottom: 25px;
}

.property-row {
  display: flex;
  padding: 10px 0;
  border-bottom: 1px solid #f0f0f0;
  font-size: 14px;
}

.property-label {
  flex: 0 0 120px;
  color: #666;
  font-weight: 500;
}

.property-value {
  flex: 1;
  color: #333;
}

.property-value a {
  color: #e91e63;
  text-decoration: none;
}

.property-value a:hover {
  text-decoration: underline;
}

.stock-available {
  color: #4caf50;
}

.installment-info {
  color: #e91e63;
  font-size: 13px;
  padding: 15px 0;
}

/* FİYAT */
.product-price-section {
  margin-bottom: 30px;
}

.price-display {
  display: flex;
  align-items: baseline;
  gap: 15px;
}

.current-price {
  font-size: 32px;
  font-weight: bold;
  color: #333;
}

/* SEPET BÖLÜMÜ */
.product-cart-section {
  display: flex;
  gap: 15px;
  margin-bottom: 30px;
  align-items: stretch;
}

.quantity-selector {
  display: flex;
  border: 2px solid #e0e0e0;
  border-radius: 5px;
  overflow: hidden;
  height: 50px;
}

.qty-btn {
  width: 40px;
  border: none;
  background-color: #f5f5f5;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: #666;
}

.qty-btn:hover:not(:disabled) {
  background-color: #e91e63;
  color: white;
}

.qty-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.qty-input {
  width: 60px;
  border: none;
  text-align: center;
  font-size: 16px;
  font-weight: bold;
  outline: none;
}

.add-to-cart-btn {
  flex: 1;
  background-color: #e91e63;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  font-weight: bold;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: all 0.3s;
}

.add-to-cart-btn:hover {
  background-color: #c2185b;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(233, 30, 99, 0.3);
}

.favorite-btn {
  width: 50px;
  background-color: white;
  border: 2px solid #e0e0e0;
  border-radius: 5px;
  cursor: pointer;
  font-size: 20px;
  color: #999;
  transition: all 0.3s;
}

.favorite-btn:hover {
  border-color: #e91e63;
  color: #e91e63;
}

.favorite-btn .fas {
  color: #e91e63;
}

/* KULLANICI AKSİYONLARI */
.user-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  padding: 20px 0;
  border-top: 1px solid #e0e0e0;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  background-color: white;
  border: 1px solid #e0e0e0;
  border-radius: 5px;
  cursor: pointer;
  font-size: 14px;
  color: #666;
  transition: all 0.3s;
}

.action-btn:hover {
  border-color: #e91e63;
  color: #e91e63;
}

.action-btn i {
  font-size: 16px;
}

/* RESPONSIVE */
@media (max-width: 1024px) {
  .product-detail-container {
    flex-direction: column;
  }

  .product-left-section {
    flex: 1;
  }

  .zoom-preview {
    display: none;
  }
}

@media (max-width: 768px) {
  .container {
    padding: 0 15px;
  }

  .product-left-section {
    flex-direction: column-reverse;
  }

  .product-thumbnails {
    flex-direction: row;
    overflow-x: auto;
  }

  .thumbnail-item {
    flex-shrink: 0;
  }

  .image-zoom-container {
    height: 400px;
  }

  .product-title {
    font-size: 20px;
  }

  .current-price {
    font-size: 28px;
  }

  .product-cart-section {
    flex-wrap: wrap;
  }

  .quantity-selector {
    flex: 0 0 100%;
  }

  .add-to-cart-btn {
    flex: 1;
    min-width: calc(100% - 65px);
  }
}
</style>