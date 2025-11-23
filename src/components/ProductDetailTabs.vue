<template>
  <div class="product-detail-tabs">
    
    <!-- Tab Başlıkları -->
    <div class="tab-headers">
      <button 
        v-for="(tab, index) in tabs" 
        :key="index"
        class="tab-header"
        :class="{ active: activeTab === index }"
        @click="activeTab = index"
      >
        {{ tab.title }}
      </button>
    </div>

    <!-- Tab İçerikleri -->
    <div class="tab-contents">
      
      <!-- Ürün Bilgisi -->
      <div v-show="activeTab === 0" class="tab-content">
        <div class="product-description">
          <p>
            Annihilation dalgası galaksiyi yok ederek ilerlemeyi sürdürüyor. Nova aralarında Drax, Ronan ve Gamora gibi kudretli şampiyonlar bulunan kararlı bir direnişe önderlik ediyor. Fakat Annihilus'un yepyeni bir silahı var: dünyaları yutan Galactus!
          </p>
          <p><strong>Yazar adı:</strong> <em>Keith Giffen</em></p>
          <p><strong>Çevirmen Adı:</strong> <em>Egemen Görçek</em></p>
          <p><strong>Yayınevi:</strong> Gerekli Şeyler Yayıncılık</p>
          <p><strong>Orijinal adı:</strong> <em>Annihilation Book 1-2-3</em></p>
          <p><strong>Cilt Bilgisi:</strong> <em>karton kapak</em></p>
          <p><strong>Sayfa Sayısı:</strong> 832</p>
          <p><strong>Kitap Boyutları:</strong> <em>16 * 24</em></p>
        </div>
      </div>

      <!-- Yorumlar -->
      <div v-show="activeTab === 1" class="tab-content">
        <div class="comments-empty">
          <p>Bu ürüne ilk yorumu siz yapın!</p>
          <button class="btn-primary" @click="openCommentForm">Yorum Yaz</button>
        </div>
      </div>

      <!-- Taksit Seçenekleri -->
      <div v-show="activeTab === 2" class="tab-content">
        <div class="installment-options">
          <p>* 77,41 TL den başlayan taksitlerle!</p>
        </div>
      </div>

      <!-- Önerileriniz -->
      <div v-show="activeTab === 3" class="tab-content">
        <div class="product-suggestions">
          <p>Ürün hakkında öneri ve görüşlerinizi paylaşabilirsiniz.</p>
        </div>
      </div>

    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'

const activeTab = ref(0)

const tabs = [
  { title: 'Ürün Bilgisi' },
  { title: 'Yorumlar' },
  { title: 'Taksit Seçenekleri' },
  { title: 'Önerileriniz' }
]

const openCommentForm = () => {
  console.log('Yorum formu açıldı')
}
</script>

<style scoped>
.product-detail-tabs {
  margin: 50px 0;
}

.tab-headers {
  display: flex;
  border-bottom: 2px solid #e0e0e0;
  gap: 5px;
}

.tab-header {
  padding: 15px 30px;
  background: transparent;
  border: none;
  border-bottom: 3px solid transparent;
  cursor: pointer;
  font-size: 15px;
  font-weight: 600;
  color: #666;
  transition: all 0.3s;
}

.tab-header:hover {
  color: #e91e63;
}

.tab-header.active {
  color: #e91e63;
  border-bottom-color: #e91e63;
}

.tab-contents {
  padding: 30px 0;
}

.tab-content {
  line-height: 1.8;
  color: #555;
}

.product-description p {
  margin-bottom: 15px;
}

.comments-empty {
  text-align: center;
  padding: 50px 20px;
}

.btn-primary {
  padding: 12px 30px;
  background-color: #e91e63;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 14px;
  font-weight: bold;
  margin-top: 20px;
  transition: all 0.3s;
}

.btn-primary:hover {
  background-color: #c2185b;
}

.installment-options,
.product-suggestions {
  padding: 30px;
  background: #f8f8f8;
  border-radius: 8px;
  text-align: center;
}

@media (max-width: 768px) {
  .tab-headers {
    overflow-x: auto;
  }

  .tab-header {
    padding: 12px 20px;
    font-size: 13px;
    white-space: nowrap;
  }
}
</style>