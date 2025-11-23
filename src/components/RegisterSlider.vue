<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useUiStore } from '@/stores/uiStore'

const uiStore = useUiStore()
const { isRegisterSliderOpen } = storeToRefs(uiStore)

// Form verileri
const formData = ref({
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  gender: '',
  phone: '',
  emailConsent: false,
  termsAccepted: false,
  privacyAccepted: false
})

const showPassword = ref(false)

const closeRegister = () => {
  uiStore.closeRegisterSlider()
}

const togglePassword = () => {
  showPassword.value = !showPassword.value
}

const handleSubmit = () => {
  // Form gönderme işlemleri burada yapılacak
  console.log('Form Data:', formData.value)
}
</script>

<template>
  <div class="slider-container" :class="{ 'is-open': isRegisterSliderOpen }">
    
    <div class="slider-overlay" @click="closeRegister"></div>

    <div class="slider-panel">
      
      <button @click="closeRegister" class="close-btn">&times;</button>

      <div class="form-content">
        
        <!-- Başlık -->
        <div class="header-section">
          <h1 class="main-title">YENİ ÜYELİK</h1>
        </div>

        <form @submit.prevent="handleSubmit">
          
          <!-- Adı -->
          <div class="form-group">
            <label for="firstName">
              Adı
              <span class="required">*</span>
            </label>
            <input 
              type="text" 
              id="firstName"
              v-model="formData.firstName"
              required
            />
          </div>

          <!-- Soyadı -->
          <div class="form-group">
            <label for="lastName">
              Soyadı
              <span class="required">*</span>
            </label>
            <input 
              type="text" 
              id="lastName"
              v-model="formData.lastName"
              required
            />
          </div>

          <!-- Email -->
          <div class="form-group">
            <label for="email">
              Email
              <span class="required">*</span>
            </label>
            <input 
              type="email" 
              id="email"
              v-model="formData.email"
              required
            />
          </div>

          <!-- Şifre -->
          <div class="form-group">
            <label for="password">
              Şifre
              <span class="required">*</span>
            </label>
            <div class="password-input-wrapper">
              <input 
                :type="showPassword ? 'text' : 'password'" 
                id="password"
                v-model="formData.password"
                required
              />
              <button type="button" class="password-toggle" @click="togglePassword">
                <span class="eye-icon">👁</span>
              </button>
            </div>
          </div>

          <!-- Cinsiyet -->
          <div class="form-group">
            <label>
              Cinsiyet
              <span class="required">*</span>
            </label>
            <div class="radio-group">
              <label class="radio-label">
                <input 
                  type="radio" 
                  name="gender" 
                  value="Erkek"
                  v-model="formData.gender"
                  required
                />
                <span>Erkek</span>
              </label>
              <label class="radio-label">
                <input 
                  type="radio" 
                  name="gender" 
                  value="Kadın"
                  v-model="formData.gender"
                  required
                />
                <span>Kadın</span>
              </label>
              <label class="radio-label">
                <input 
                  type="radio" 
                  name="gender" 
                  value="Belirtmek istemiyorum"
                  v-model="formData.gender"
                  required
                />
                <span>Belirtmek istemiyorum</span>
              </label>
            </div>
          </div>

          <!-- Cep Telefonu -->
          <div class="form-group">
            <label for="phone">
              Cep Telefonu
              <span class="required">*</span>
            </label>
            <input 
              type="tel" 
              id="phone"
              v-model="formData.phone"
              placeholder="(5XX) XXX XX XX"
              required
            />
          </div>

          <!-- Email Onay Checkbox -->
          <div class="form-group checkbox-group">
            <label class="checkbox-label">
              <input 
                type="checkbox"
                v-model="formData.emailConsent"
              />
              <span class="checkbox-text">
                Aydınlatma Metninde belirtilen ilkeler nezdinde Elektronik Ticaret İletisi almak istiyorum.
              </span>
            </label>
          </div>

          <!-- Üyelik Sözleşmesi Checkbox -->
          <div class="form-group checkbox-group">
            <label class="checkbox-label">
              <input 
                type="checkbox"
                v-model="formData.termsAccepted"
                required
              />
              <span class="checkbox-text">
                <a href="#" class="link" @click.prevent>Üyelik sözleşmesini kabul ediyorum.</a>
              </span>
            </label>
          </div>

          <!-- Kişisel Veriler Checkbox -->
          <div class="form-group checkbox-group">
            <label class="checkbox-label">
              <input 
                type="checkbox"
                v-model="formData.privacyAccepted"
                required
              />
              <span class="checkbox-text">
                <a href="#" class="link" @click.prevent>Kişisel verilerin işlenmesine ilişkin Aydınlatma Metnini okudum.</a>
              </span>
            </label>
          </div>

          <!-- reCAPTCHA -->
          <div class="form-group recaptcha-container">
            <div class="recaptcha-box">
              <label class="recaptcha-label">
                <input type="checkbox" required />
                <span>Ben robot değilim</span>
              </label>
              <div class="recaptcha-logo">
                <div class="recaptcha-icon">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="#4285F4" stroke-width="2"/>
                    <path d="M12 6v6l4 2" stroke="#4285F4" stroke-width="2" stroke-linecap="round"/>
                  </svg>
                </div>
                <div class="recaptcha-text">
                  <div class="recaptcha-title">reCAPTCHA</div>
                  <div class="recaptcha-links">
                    <a href="#" @click.prevent>Gizlilik</a> - <a href="#" @click.prevent>Şartlar</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Butonlar -->
          <div class="button-group">
            <button type="button" @click="closeRegister" class="btn btn-cancel">İptal</button>
            <button type="submit" class="btn btn-submit">Kaydol</button>
          </div>

        </form>

      </div>
    </div>
  </div>
</template>

<style scoped>
/* Ana Konteyner */
.slider-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1000;
  visibility: hidden;
  opacity: 0;
  transition: opacity 0.3s ease, visibility 0.3s ease;
}

.slider-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
}

.slider-panel {
  position: absolute;
  top: 0;
  right: 0;
  width: 100%;
  max-width: 500px;
  height: 100%;
  background-color: #ffffff;
  box-shadow: -5px 0 15px rgba(0,0,0,0.1);
  transform: translateX(100%);
  transition: transform 0.3s ease;
  overflow-y: auto;
}

.slider-container.is-open {
  visibility: visible;
  opacity: 1;
}

.slider-container.is-open .slider-panel {
  transform: translateX(0);
}

/* Kapatma Butonu */
.close-btn {
  position: absolute;
  top: 15px;
  right: 15px;
  background: none;
  border: none;
  font-size: 32px;
  color: #888;
  cursor: pointer;
  z-index: 10;
  width: 35px;
  height: 35px;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
  padding: 0;
}

.close-btn:hover {
  color: #333;
}

/* Form İçeriği */
.form-content {
  padding: 0;
}

.header-section {
  margin-bottom: 30px;
}

.main-title {
  background-color: #2b2b2b;
  color: white;
  font-size: 16px;
  font-weight: 700;
  padding: 18px 30px;
  margin: 0;
  text-align: center;
  letter-spacing: 1.5px;
  position: relative;
  clip-path: polygon(0 0, calc(100% - 30px) 0, 100% 50%, calc(100% - 30px) 100%, 0 100%);
}

form {
  padding: 30px;
  padding-top: 0;
}

/* Form Grupları */
.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.required {
  color: #ff0000;
  margin-left: 3px;
  font-weight: 700;
}

/* Input Stilleri */
.form-group input[type="text"],
.form-group input[type="email"],
.form-group input[type="password"],
.form-group input[type="tel"] {
  width: 100%;
  padding: 12px 15px;
  font-size: 14px;
  border: 1px solid #ddd;
  border-radius: 3px;
  box-sizing: border-box;
  transition: border-color 0.2s;
  font-family: inherit;
}

.form-group input:focus {
  outline: none;
  border-color: #999;
}

/* Şifre Input */
.password-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.password-input-wrapper input {
  padding-right: 45px;
}

.password-toggle {
  position: absolute;
  right: 10px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.eye-icon {
  font-size: 18px;
  color: #999;
}

/* Radio Buttons */
.radio-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.radio-label {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 400;
  font-size: 14px;
  cursor: pointer;
  color: #333;
}

.radio-label input[type="radio"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
  margin: 0;
}

.radio-label span {
  user-select: none;
}

/* Checkbox Grupları */
.checkbox-group {
  margin-bottom: 15px;
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  cursor: pointer;
  font-weight: 400;
}

.checkbox-label input[type="checkbox"] {
  width: 18px;
  height: 18px;
  margin-top: 2px;
  cursor: pointer;
  flex-shrink: 0;
}

.checkbox-text {
  font-size: 13px;
  color: #666;
  line-height: 1.6;
  user-select: none;
}

.checkbox-text .link {
  color: #333;
  text-decoration: underline;
  cursor: pointer;
}

.checkbox-text .link:hover {
  color: #000;
}

/* reCAPTCHA */
.recaptcha-container {
  margin: 30px 0;
}

.recaptcha-box {
  border: 1px solid #d3d3d3;
  border-radius: 3px;
  padding: 15px 20px;
  background-color: #f9f9f9;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.recaptcha-label {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.recaptcha-label input[type="checkbox"] {
  width: 24px;
  height: 24px;
  cursor: pointer;
  margin: 0;
}

.recaptcha-logo {
  display: flex;
  align-items: center;
  gap: 5px;
}

.recaptcha-icon {
  display: flex;
  align-items: center;
  justify-content: center;
}

.recaptcha-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
}

.recaptcha-title {
  font-size: 10px;
  color: #555;
  font-weight: 600;
  line-height: 1;
}

.recaptcha-links {
  font-size: 8px;
  color: #888;
  line-height: 1;
}

.recaptcha-links a {
  color: #888;
  text-decoration: none;
}

.recaptcha-links a:hover {
  text-decoration: underline;
}

/* Butonlar */
.button-group {
  display: flex;
  gap: 15px;
  margin-top: 30px;
}

.btn {
  flex: 1;
  padding: 15px 20px;
  border: none;
  border-radius: 3px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.btn-cancel {
  background-color: #e8e8e8;
  color: #333;
}

.btn-cancel:hover {
  background-color: #d8d8d8;
}

.btn-submit {
  background-color: #f0e60c;
  color: #333;
}

.btn-submit:hover {
  background-color: #e0d600;
}

/* Scrollbar Stilleri */
.slider-panel::-webkit-scrollbar {
  width: 8px;
}

.slider-panel::-webkit-scrollbar-track {
  background: #f1f1f1;
}

.slider-panel::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}

.slider-panel::-webkit-scrollbar-thumb:hover {
  background: #555;
}

/* Mobil Responsive */
@media (max-width: 600px) {
  .slider-panel {
    max-width: 100%;
  }

  form {
    padding: 20px;
  }

  .main-title {
    font-size: 14px;
    padding: 15px 20px;
  }

  .button-group {
    flex-direction: column;
  }

  .btn {
    width: 100%;
  }

  .recaptcha-box {
    flex-direction: column;
    gap: 15px;
    align-items: flex-start;
  }
}
</style>