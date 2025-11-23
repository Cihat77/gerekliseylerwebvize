<template>
  <div class="product-card">
    
    <!-- Ürün Resmi -->
    <div class="product-image-container">
      <a :href="`/urun/${product.id}`" class="product-link">
        
        <!-- Etiketler -->
        <div class="product-labels">
          <span v-if="product.discount" class="label discount">
            %{{ product.discount }}
          </span>
          <span v-if="product.isNew" class="label new">
            Yeni
          </span>
        </div>

        <!-- Resim -->
        <img 
          :src="product.image" 
          :alt="product.name"
          class="product-image"
        >
      </a>

      <!-- Favori Butonu -->
      <button 
        class="favorite-btn"
        :class="{ active: isFavorite }"
        @click="toggleFavorite"
        aria-label="Favorilere Ekle"
      >
        <i :class="isFavorite ? 'fas fa-heart' : 'far fa-heart'"></i>
      </button>
    </div>

    <!-- Ürün Bilgileri -->
    <div class="product-info">
      
      <!-- Marka -->
      <div class="product-brand">
        {{ product.brand }}
      </div>

      <!-- Ürün Adı -->
      <h3 class="product-name">
        <a :href="`/urun/${product.id}`">
          {{ product.name }}
        </a>
      </h3>

      <!-- Fiyat -->
      <div class="product-price">
        <span class="current-price">{{ product.price }} TL</span>
        <span v-if="product.oldPrice" class="old-price">
          {{ product.oldPrice }} TL
        </span>
      </div>

      <!-- Sepete Ekle Butonu -->
      <button 
        class="add-to-cart-btn"
        @click="handleAddToCart"
      >
        <i class="fas fa-shopping-cart"></i>
        Sepete Ekle
      </button>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'

// Props
const props = defineProps({
  product: {
    type: Object,
    required: true,
    validator: (value) => {
      return value.id && value.name && value.price && value.image
    }
  }
})

// Emits
const emit = defineEmits(['add-to-cart', 'toggle-favorite'])

// State
const isFavorite = ref(false)

// Methods
const handleAddToCart = () => {
  emit('add-to-cart', props.product)
}

const toggleFavorite = () => {
  isFavorite.value = !isFavorite.value
  emit('toggle-favorite', props.product)
}
</script>

<style scoped>
.product-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

/* Ürün Resmi */
.product-image-container {
  position: relative;
  width: 100%;
  padding-top: 133.33%; /* 3:4 aspect ratio */
  overflow: hidden;
  background-color: #f8f8f8;
}

.product-link {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: block;
}

.product-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-card:hover .product-image {
  transform: scale(1.05);
}

/* Etiketler */
.product-labels {
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.label {
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 12px;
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

/* Favori Butonu */
.favorite-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.9);
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: #999;
  transition: all 0.3s ease;
  z-index: 2;
}

.favorite-btn:hover {
  background-color: white;
  transform: scale(1.1);
  color: #e91e63;
}

.favorite-btn.active {
  color: #e91e63;
}

/* Ürün Bilgileri */
.product-info {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
}

.product-brand {
  font-size: 12px;
  color: #e91e63;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.product-name {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.4;
  min-height: 42px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-name a {
  color: #333;
  text-decoration: none;
  transition: color 0.3s ease;
}

.product-name a:hover {
  color: #e91e63;
}

/* Fiyat */
.product-price {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-top: auto;
}

.current-price {
  font-size: 20px;
  font-weight: bold;
  color: #333;
}

.old-price {
  font-size: 14px;
  color: #999;
  text-decoration: line-through;
}

/* Sepete Ekle Butonu */
.add-to-cart-btn {
  width: 100%;
  padding: 12px;
  background-color: #e91e63;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 10px;
}

.add-to-cart-btn:hover {
  background-color: #c2185b;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(233, 30, 99, 0.3);
}

.add-to-cart-btn:active {
  transform: translateY(0);
}

/* Responsive */
@media (max-width: 768px) {
  .product-info {
    padding: 15px;
  }

  .product-name {
    font-size: 14px;
    min-height: 38px;
  }

  .current-price {
    font-size: 18px;
  }

  .add-to-cart-btn {
    padding: 10px;
    font-size: 13px;
  }
}

@media (max-width: 480px) {
  .product-labels {
    top: 8px;
    left: 8px;
  }

  .label {
    padding: 4px 8px;
    font-size: 10px;
  }

  .favorite-btn {
    width: 35px;
    height: 35px;
    top: 8px;
    right: 8px;
    font-size: 16px;
  }
}
</style>