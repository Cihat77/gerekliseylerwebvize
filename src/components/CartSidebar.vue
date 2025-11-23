<template>
  <!-- Overlay -->
  <Transition name="fade">
    <div 
      v-if="isOpen" 
      class="cart-overlay"
      @click="closeCart"
    ></div>
  </Transition>

  <!-- Sepet Sidebar -->
  <Transition name="slide">
    <div v-if="isOpen" class="cart-sidebar">
      
      <!-- Başlık -->
      <div class="cart-header">
        <h2>ALIŞVERİŞ SEPETİ</h2>
        <button class="close-btn" @click="closeCart">
          <i class="fas fa-times"></i>
        </button>
      </div>

      <!-- Sepet İçeriği -->
      <div class="cart-content">
        
        <!-- Sepet Boşsa -->
        <div v-if="cartItems.length === 0" class="cart-empty">
          <i class="fas fa-shopping-cart empty-icon"></i>
          <p>Sepetinizde ürün bulunmamaktadır.</p>
        </div>

        <!-- Sepet Doluysa -->
        <div v-else>
          <div class="cart-items-info">
            Sepetinizde {{ cartItems.length }} ürün var.
          </div>

          <!-- Ürün Listesi -->
          <div class="cart-items">
            <div 
              v-for="item in cartItems" 
              :key="item.id"
              class="cart-item"
            >
              <!-- Ürün Resmi -->
              <div class="item-image">
                <img :src="item.image" :alt="item.name">
              </div>

              <!-- Ürün Bilgileri -->
              <div class="item-details">
                <h3 class="item-name">{{ item.name }}</h3>
                <p class="item-brand">{{ item.brand }}</p>
                <div class="item-quantity">
                  {{ item.quantity }} Adet - <span class="item-price">{{ item.price }} TL</span>
                </div>
              </div>

              <!-- Sil Butonu -->
              <button class="item-remove" @click="removeItem(item.id)">
                <i class="far fa-trash-alt"></i>
              </button>
            </div>
          </div>

          <!-- Sepet Toplamı -->
          <div class="cart-summary">
            <div class="summary-row">
              <span class="summary-label">Sepet Toplamı</span>
              <span class="summary-value">{{ cartTotal }} TL</span>
            </div>
          </div>

          <!-- Aksiyon Butonları -->
          <div class="cart-actions">
            <button class="btn-primary btn-purchase" @click="goToCheckout">
              SATIN AL
            </button>
            <button class="btn-secondary btn-continue" @click="closeCart">
              ALIŞVERİŞE DEVAM ET
            </button>
          </div>
        </div>

      </div>

    </div>
  </Transition>
</template>

<script setup>
import { computed } from 'vue'
import { useUiStore } from '@/stores/uiStore'
import { useCartStore } from '@/stores/cartStore'

const uiStore = useUiStore()
const cartStore = useCartStore()

const isOpen = computed(() => uiStore.isCartOpen)
const cartItems = computed(() => cartStore.items)
const cartTotal = computed(() => cartStore.total)

const closeCart = () => {
  uiStore.closeCart()
}

const removeItem = (itemId) => {
  cartStore.removeItem(itemId)
}

const goToCheckout = () => {
  // Ödeme sayfasına yönlendir
  console.log('Ödeme sayfasına gidiliyor...')
  closeCart()
}
</script>

<style scoped>
/* OVERLAY */
.cart-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 9998;
}

/* SIDEBAR */
.cart-sidebar {
  position: fixed;
  top: 0;
  right: 0;
  width: 450px;
  height: 100vh;
  background-color: white;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  box-shadow: -4px 0 15px rgba(0, 0, 0, 0.2);
}

/* HEADER */
.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 25px 30px;
  border-bottom: 1px solid #e0e0e0;
  background-color: #f8f8f8;
}

.cart-header h2 {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  margin: 0;
}

.close-btn {
  width: 35px;
  height: 35px;
  border: none;
  background-color: transparent;
  cursor: pointer;
  font-size: 20px;
  color: #666;
  transition: color 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-btn:hover {
  color: #e91e63;
}

/* CONTENT */
.cart-content {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

/* BOŞ SEPET */
.cart-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 50px 30px;
  text-align: center;
  color: #999;
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 20px;
  color: #ddd;
}

.cart-empty p {
  font-size: 16px;
  color: #666;
}

/* ÜRÜNLER */
.cart-items-info {
  padding: 20px 30px;
  font-size: 15px;
  color: #333;
  border-bottom: 1px solid #f0f0f0;
}

.cart-items {
  flex: 1;
  overflow-y: auto;
  padding: 20px 30px;
}

.cart-item {
  display: flex;
  gap: 15px;
  padding: 20px 0;
  border-bottom: 1px solid #f0f0f0;
}

.cart-item:last-child {
  border-bottom: none;
}

.item-image {
  flex: 0 0 80px;
  height: 80px;
  border: 1px solid #e0e0e0;
  border-radius: 5px;
  overflow: hidden;
}

.item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.item-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.item-name {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  line-height: 1.4;
  margin: 0;
}

.item-brand {
  font-size: 12px;
  color: #666;
  margin: 0;
}

.item-quantity {
  font-size: 13px;
  color: #666;
  margin-top: 5px;
}

.item-price {
  font-weight: bold;
  color: #333;
}

.item-remove {
  flex: 0 0 35px;
  height: 35px;
  border: none;
  background-color: transparent;
  cursor: pointer;
  color: #999;
  font-size: 16px;
  transition: color 0.3s;
}

.item-remove:hover {
  color: #e91e63;
}

/* SEPET TOPLAMI */
.cart-summary {
  padding: 25px 30px;
  border-top: 2px solid #e0e0e0;
  border-bottom: 2px solid #e0e0e0;
  background-color: #f8f8f8;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.summary-label {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.summary-value {
  font-size: 22px;
  font-weight: bold;
  color: #333;
}

/* AKSİYON BUTONLARI */
.cart-actions {
  padding: 25px 30px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.btn-primary,
.btn-secondary {
  width: 100%;
  padding: 15px;
  border: none;
  border-radius: 5px;
  font-size: 15px;
  font-weight: bold;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-purchase {
  background-color: #f0e60c;
  color: #333;
}

.btn-purchase:hover {
  background-color: #d4ca0a;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(240, 230, 12, 0.3);
}

.btn-continue {
  background-color: #e0e0e0;
  color: #666;
}

.btn-continue:hover {
  background-color: #d0d0d0;
}

/* ANİMASYONLAR */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}

/* RESPONSIVE */
@media (max-width: 768px) {
  .cart-sidebar {
    width: 100%;
    max-width: 400px;
  }
}

@media (max-width: 480px) {
  .cart-sidebar {
    max-width: 100%;
  }

  .cart-header,
  .cart-items-info,
  .cart-items,
  .cart-summary,
  .cart-actions {
    padding-left: 20px;
    padding-right: 20px;
  }
}
</style>