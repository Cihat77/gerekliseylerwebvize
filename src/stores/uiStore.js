import { defineStore } from 'pinia'

export const useUiStore = defineStore('ui', {
  state: () => ({
    isLoginOpen: false,
    isCartOpen: false,
  }),

  actions: {
    openLoginSlider() {
      this.isLoginOpen = true
      // Sepet açıksa kapat
      this.isCartOpen = false
    },

    closeLoginSlider() {
      this.isLoginOpen = false
    },

    openCart() {
      this.isCartOpen = true
      // Login açıksa kapat
      this.isLoginOpen = false
    },

    closeCart() {
      this.isCartOpen = false
    }
  }
})