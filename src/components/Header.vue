<template>
  <header class="site-header-container">
    
    <!-- 1. BÖLÜM: ÜST SARI BAR -->
    <div class="top-yellow-bar">
      <div class="top-yellow-content">
        <div class="social-section">
          <span class="follow-text">BIZI TAKIP EDIN</span>
          <div class="social-icons">
            <a href="#" class="social-icon">
              <i class="fab fa-facebook-f"></i>
            </a>
            <a href="#" class="social-icon">
              <i class="fab fa-twitter"></i>
            </a>
            <a href="#" class="social-icon">
              <i class="fab fa-youtube"></i>
            </a>
            <a href="#" class="social-icon">
              <i class="fab fa-instagram"></i>
            </a>
          </div>
        </div>

        <nav class="top-menu">
          <a href="#">GEREKLİ ŞEYLER B2B (BAYİLİK)</a>
          <a href="#">HAFTANIN ÜRÜNÜ</a>
          <a href="#">GEREKLİ ŞEYLER</a>
          <a href="#">MARKALARIMIZ</a>
          <a href="#">BİZ KİMİZ</a>
        </nav>
      </div>
    </div>

    <!-- 2. BÖLÜM: ANA HEADER -->
    <div class="main-header">
      <div class="main-header-content">
        
        <div class="search-container">
          <input type="text" placeholder="Aradığınız ürünü yazın..." />
          <button class="search-button">
            <i class="fas fa-search"></i>
          </button>
        </div>

        <div class="logo-container">
          <router-link to="/">
            <h1 class="logo-text">GEREKLİ ŞEYLER</h1>
          </router-link>
        </div>

        <div class="header-actions">
          <a href="#" class="action-link">SİPARİŞ TAKİBİ</a>
          <a href="#" @click.prevent="openLogin" class="action-link">ÜYE GİRİŞİ</a>
          
          <!-- Sepet Butonu -->
          <a href="#" @click.prevent="openCart" class="cart-link">
            <i class="fas fa-shopping-cart"></i>
            <span class="cart-count">({{ cartItemCount }})</span>
          </a>
        </div>

      </div>
    </div>

    <!-- 3. BÖLÜM: KATEGORİ NAVİGASYONU -->
    <nav class="category-navigation">
      <ul class="category-list">
        <li>
          <router-link to="/urun/annihilation">ÇİZGİ ROMAN</router-link>
        </li>
        <li>
          <router-link to="/urun/annihilation">HEYKEL-FİGÜR</router-link>
        </li>
        <li>
          <router-link to="/urun/annihilation">SANAT - ÇİZİM KİTAPLARI</router-link>
        </li>
        <li>
          <router-link to="/urun/annihilation">MANGA</router-link>
        </li>
        <li>
          <router-link to="/urun/annihilation">AKSESUAR</router-link>
        </li>
        <li>
          <router-link to="/urun/annihilation">ART & DRAWING BOOKS</router-link>
        </li>
        <li>
          <router-link to="/urun/annihilation">KART OYUNLARI</router-link>
        </li>
      </ul>
    </nav>

  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useUiStore } from '@/stores/uiStore'
import { useCartStore } from '@/stores/cartStore'

const uiStore = useUiStore()
const cartStore = useCartStore()

const cartItemCount = computed(() => cartStore.itemCount)

const openLogin = () => {
  uiStore.openLoginSlider()
}

const openCart = () => {
  uiStore.openCart()
}
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.site-header-container {
  width: 100%;
  font-family: Arial, sans-serif;
}

/* ÜST SARI BAR */
.top-yellow-bar {
  width: 100%;
  background-color: #f0e60c;
  padding: 8px 0;
}

.top-yellow-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.social-section {
  display: flex;
  align-items: center;
  gap: 15px;
}

.follow-text {
  font-size: 12px;
  font-weight: bold;
  color: #000;
  letter-spacing: 0.5px;
}

.social-icons {
  display: flex;
  gap: 12px;
}

.social-icon {
  color: #000;
  text-decoration: none;
  font-size: 14px;
  transition: opacity 0.3s;
}

.social-icon:hover {
  opacity: 0.7;
}

.top-menu {
  display: flex;
  gap: 25px;
}

.top-menu a {
  color: #000;
  text-decoration: none;
  font-size: 11px;
  font-weight: bold;
  letter-spacing: 0.3px;
  transition: opacity 0.3s;
}

.top-menu a:hover {
  opacity: 0.7;
}

/* ANA HEADER */
.main-header {
  width: 100%;
  background-color: #2b2b2b;
  padding: 20px 0;
}

.main-header-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 30px;
}

.search-container {
  display: flex;
  flex: 0 0 350px;
  border: 3px solid #f0e60c;
  background-color: white;
  border-radius: 5px;
  overflow: hidden;
}

.search-container input {
  flex: 1;
  border: none;
  padding: 10px 15px;
  outline: none;
  font-size: 14px;
  color: #333;
}

.search-container input::placeholder {
  color: #999;
}

.search-button {
  border: none;
  background-color: white;
  padding: 0 15px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
  font-size: 16px;
}

.search-button:hover {
  color: #e91e63;
}

.logo-container {
  flex: 1;
  display: flex;
  justify-content: center;
}

.logo-container a {
  text-decoration: none;
}

.logo-text {
  font-size: 42px;
  font-weight: bold;
  color: #f0e60c;
  letter-spacing: 2px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
  margin: 0;
  transition: opacity 0.3s;
}

.logo-text:hover {
  opacity: 0.9;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 25px;
}

.action-link {
  color: white;
  text-decoration: none;
  font-size: 13px;
  font-weight: bold;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: color 0.3s;
}

.action-link:hover {
  color: #f0e60c;
}

.cart-link {
  display: flex;
  align-items: center;
  gap: 5px;
  color: white;
  text-decoration: none;
  font-size: 18px;
  transition: color 0.3s;
  cursor: pointer;
}

.cart-link:hover {
  color: #f0e60c;
}

.cart-count {
  font-size: 13px;
  font-weight: bold;
}

/* KATEGORİ NAVİGASYONU */
.category-navigation {
  width: 100%;
  background-color: #2b2b2b;
  border-top: 1px solid #444;
  padding: 12px 0;
  overflow-x: auto;
}

.category-list {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 30px;
  display: flex;
  justify-content: center;
  align-items: center;
  list-style: none;
  gap: 30px;
  flex-wrap: wrap;
}

.category-list li {
  white-space: nowrap;
}

.category-list a {
  color: white;
  text-decoration: none;
  font-size: 13px;
  font-weight: bold;
  letter-spacing: 0.5px;
  transition: color 0.3s;
  padding: 5px 0;
  display: block;
}

.category-list a:hover,
.category-list a.router-link-active {
  color: #f0e60c;
  border-bottom: 2px solid #f0e60c;
}

/* RESPONSIVE */
@media (max-width: 1024px) {
  .top-yellow-content {
    flex-direction: column;
    gap: 10px;
  }

  .top-menu {
    gap: 15px;
  }

  .main-header-content {
    flex-wrap: wrap;
    justify-content: center;
  }

  .search-container {
    flex: 0 0 100%;
    order: 3;
  }

  .logo-container {
    order: 1;
  }

  .header-actions {
    order: 2;
  }
}

@media (max-width: 768px) {
  .top-yellow-bar {
    padding: 10px 0;
  }

  .top-yellow-content {
    padding: 0 15px;
  }

  .top-menu {
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
  }

  .top-menu a {
    font-size: 10px;
  }

  .main-header-content {
    padding: 0 15px;
    gap: 15px;
  }

  .logo-text {
    font-size: 32px;
  }

  .header-actions {
    gap: 15px;
  }

  .category-list {
    padding: 0 15px;
    gap: 20px;
    justify-content: flex-start;
  }

  .category-navigation {
    overflow-x: scroll;
  }
}

@media (max-width: 480px) {
  .social-section {
    flex-direction: column;
    gap: 8px;
  }

  .logo-text {
    font-size: 24px;
  }

  .action-link {
    font-size: 11px;
  }

  .category-list a {
    font-size: 12px;
  }
}
</style>