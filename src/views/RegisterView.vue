<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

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

const togglePassword = () => {
  showPassword.value = !showPassword.value
}

const handleSubmit = () => {
  // Form gönderme işlemleri burada yapılacak
  console.log('Form Data:', formData.value)
}

const handleCancel = () => {
  router.push('/') // Ana sayfaya dön
}
</script>

<template>
  <div class="register-page">
    <div class="register-container">
      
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
          <button type="button" @click="handleCancel" class="btn btn-cancel">İptal</button>
          <button type="submit" class="btn btn-submit">Kaydol</button>
        </div>

      </form>

    </div>
  </div>
</template>

<style scoped>
.register-page {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding: 40px 20px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
}

.register-container {
  background-color: white;
  max-width: 600px;
  width: 100%;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  border-radius: 8px;
  overflow: hidden;
}

.header-section {
  margin-bottom: 0;
}

.main-title {
  background-color: #2b2b2b;
  color: white;
  font-size: 18px;
  font-weight: 700;
  padding: 20px 30px;
  margin: 0;
  text-align: center;
  letter-spacing: 1.5px;
  position: relative;
  clip-path: polygon(0 0, calc(100% - 30px) 0, 100% 50%, calc(100% - 30px) 100%, 0 100%);
}

form {
  padding: 40px;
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

/* Mobil Responsive */
@media (max-width: 768px) {
  .register-page {
    padding: 20px 10px;
  }

  form {
    padding: 30px 20px;
  }

  .main-title {
    font-size: 16px;
    padding: 18px 20px;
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