<template>
  <!-- Overlay -->
  <Transition name="overlay">
    <div 
      v-if="isLoginOpen" 
      class="slider-overlay"
      @click="closeLogin"
    ></div>
  </Transition>

  <!-- Slider Panel -->
  <Transition name="slide">
    <div 
      v-if="isLoginOpen" 
      class="slider-panel"
      @click.stop
    >
      
      <!-- Kapatma Butonu -->
      <button @click="closeLogin" class="close-btn">
        <i class="fas fa-times"></i>
      </button>

      <!-- Form İçeriği -->
      <div class="form-content">
        
        <h2>HOŞ GELDİNİZ</h2>
        <p>Hızlı ve güvenli alışverişe giriş yapın!</p>

        <form @submit.prevent="handleLogin">
          <div class="input-group">
            <input 
              type="email" 
              v-model="email"
              placeholder="E-mail adresiniz"
              required
            />
          </div>
          
          <div class="input-group">
            <input 
              type="password"
              v-model="password" 
              placeholder="Şifreniz"
              required
            />
          </div>

          <div class="form-options">
            <label>
              <input type="checkbox" v-model="rememberMe" />
              Beni Hatırla
            </label>
            <a href="#" @click.prevent>Şifremi Unuttum</a>
          </div>

          <button type="submit" class="btn btn-yellow">
            Giriş Yap
          </button>
        </form>

        <div class="divider"></div>

        <h2>HENÜZ ÜYE DEĞİL MİSİNİZ?</h2>
        <p>Kolayca üye olabilirsiniz.</p>

        <button @click="goToRegister" class="btn btn-dark">
          Hemen Üye Ol
        </button>
        
        <button class="btn btn-facebook">
          <i class="fab fa-facebook-f"></i> Facebook ile Bağlan
        </button>
        
        <button class="btn btn-google">
          <i class="fab fa-google"></i> Google ile Bağlan
        </button>

      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useUiStore } from '@/stores/uiStore'
import { useRouter } from 'vue-router'

const uiStore = useUiStore()
const router = useRouter()
const { isLoginOpen } = storeToRefs(uiStore)

// Form States
const email = ref('')
const password = ref('')
const rememberMe = ref(false)

// Kapat
const closeLogin = () => {
  uiStore.closeLoginSlider()
}

// Kayıt sayfasına yönlendir
const goToRegister = () => {
  uiStore.closeLoginSlider()
  router.push('/register')
}

// Login İşlemi
const handleLogin = () => {
  console.log('Login:', email.value, password.value)
  // Buraya login API çağrısı gelecek
  closeLogin()
}
</script>

<style scoped>
/* OVERLAY - Arka Plan Karartma */
.slider-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.6);
  z-index: 9998;
  cursor: pointer;
}

.overlay-enter-active,
.overlay-leave-active {
  transition: opacity 0.3s ease;
}

.overlay-enter-from,
.overlay-leave-to {
  opacity: 0;
}

/* SLIDER PANEL - Sağdan Açılan */
.slider-panel {
  position: fixed;
  top: 0;
  right: 0;
  width: 100%;
  max-width: 450px;
  height: 100%;
  background-color: white;
  box-shadow: -5px 0 20px rgba(0, 0, 0, 0.3);
  z-index: 9999;
  overflow-y: auto;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}

/* KAPATMA BUTONU */
.close-btn {
  position: absolute;
  top: 20px;
  right: 20px;
  width: 40px;
  height: 40px;
  background: transparent;
  border: none;
  font-size: 28px;
  color: #666;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.3s;
  z-index: 10;
}

.close-btn:hover {
  background-color: #f5f5f5;
  color: #e91e63;
}

/* FORM İÇERİĞİ */
.form-content {
  padding: 80px 40px 40px;
}

h2 {
  font-size: 22px;
  font-weight: 700;
  color: #333;
  margin-top: 0;
  margin-bottom: 10px;
}

p {
  font-size: 15px;
  color: #666;
  margin-bottom: 25px;
}

/* INPUT GROUP */
.input-group {
  margin-bottom: 18px;
}

.input-group input {
  width: 100%;
  padding: 14px 16px;
  font-size: 15px;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  box-sizing: border-box;
  transition: border-color 0.3s;
}

.input-group input:focus {
  border-color: #e91e63;
  outline: none;
}

/* FORM OPTIONS */
.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  color: #555;
  margin-bottom: 25px;
}

.form-options label {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}

.form-options a {
  color: #e91e63;
  text-decoration: none;
  transition: opacity 0.3s;
}

.form-options a:hover {
  opacity: 0.7;
}

/* DIVIDER */
.divider {
  border-top: 1px solid #e0e0e0;
  margin: 35px 0;
}

/* BUTONLAR */
.btn {
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 6px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  margin-bottom: 12px;
  text-align: center;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.btn-yellow {
  background-color: #f0e60c;
  color: #333;
}

.btn-yellow:hover {
  background-color: #d9d10b;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(240, 230, 12, 0.3);
}

.btn-dark {
  background-color: #2b2b2b;
  color: white;
}

.btn-dark:hover {
  background-color: #1a1a1a;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.btn-facebook {
  background-color: #1877F2;
  color: white;
}

.btn-facebook:hover {
  background-color: #0d6efd;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(24, 119, 242, 0.3);
}

.btn-google {
  background-color: #4285F4;
  color: white;
}

.btn-google:hover {
  background-color: #357ae8;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(66, 133, 244, 0.3);
}

/* RESPONSIVE */
@media (max-width: 768px) {
  .slider-panel {
    max-width: 100%;
  }

  .form-content {
    padding: 70px 30px 30px;
  }

  h2 {
    font-size: 20px;
  }

  p {
    font-size: 14px;
  }
}

@media (max-width: 480px) {
  .form-content {
    padding: 60px 20px 20px;
  }

  .close-btn {
    top: 15px;
    right: 15px;
    width: 35px;
    height: 35px;
    font-size: 24px;
  }
}
</style>