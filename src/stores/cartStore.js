import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [
      // Örnek ürün
      {
        id: 15403,
        name: 'Annihilation 1-2-3 (3 Kitap Tam Set)',
        brand: 'Gerekli Şeyler',
        price: '750,00',
        quantity: 1,
        image: '/cizgiroman1.png'
      }
    ]
  }),

  getters: {
    itemCount: (state) => {
      return state.items.reduce((total, item) => total + item.quantity, 0)
    },

    total: (state) => {
      return state.items.reduce((total, item) => {
        const price = parseFloat(item.price.replace(',', '.'))
        return total + (price * item.quantity)
      }, 0).toFixed(2).replace('.', ',')
    }
  },

  actions: {
    addItem(product) {
      const existingItem = this.items.find(item => item.id === product.id)
      
      if (existingItem) {
        existingItem.quantity++
      } else {
        this.items.push({
          ...product,
          quantity: 1
        })
      }
    },

    removeItem(itemId) {
      const index = this.items.findIndex(item => item.id === itemId)
      if (index > -1) {
        this.items.splice(index, 1)
      }
    },

    updateQuantity(itemId, quantity) {
      const item = this.items.find(item => item.id === itemId)
      if (item) {
        item.quantity = quantity
      }
    },

    clearCart() {
      this.items = []
    }
  }
})