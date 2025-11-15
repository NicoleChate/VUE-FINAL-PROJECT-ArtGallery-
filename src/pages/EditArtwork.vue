<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const artwork = ref({})
const index = route.params.id

onMounted(() => {
  const saved = JSON.parse(localStorage.getItem('artworks') || '[]')
  artwork.value = saved[index]
})

const update = () => {
  const saved = JSON.parse(localStorage.getItem('artworks') || '[]')
  saved[index] = artwork.value
  localStorage.setItem('artworks', JSON.stringify(saved))
  router.push('/gallery')
}
</script>

<template>
  <div class="container mt-4">
    <h2>Edit Artwork</h2>

    <form @submit.prevent="update">
      <input v-model="artwork.title" class="form-control mb-2">
      <input v-model="artwork.category" class="form-control mb-2">
      <input v-model="artwork.image" class="form-control mb-2">

      <button class="btn btn-success">Update</button>
    </form>
  </div>
</template>
