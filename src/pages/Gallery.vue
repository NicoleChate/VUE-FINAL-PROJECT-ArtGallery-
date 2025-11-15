<script setup>
import { ref, computed, onMounted } from 'vue'
import ArtworkCard from '../components/ArtworkCard.vue'

const artworks = ref([])

onMounted(() => {
  const saved = localStorage.getItem('artworks')
  artworks.value = saved ? JSON.parse(saved) : []
})

const deleteArtwork = (index) => {
  artworks.value.splice(index, 1)
  localStorage.setItem('artworks', JSON.stringify(artworks.value))
}

// computed property (Requirement #14)
const totalArtworks = computed(() => artworks.value.length)
</script>

<template>
  <div class="container mt-4">
    <h2>Gallery ({{ totalArtworks }})</h2>

    <p v-if="artworks.length === 0" class="text-muted">No artworks yet. Add one!</p>

    <div class="row mt-3">
      <div class="col-md-4 mb-3" v-for="(art, index) in artworks" :key="index">
        <ArtworkCard 
          :title="art.title"
          :image="art.image"
          :category="art.category"
          @delete="deleteArtwork(index)"
          @edit="$router.push('/edit/' + index)"
        />
      </div>
    </div>
  </div>
</template>
