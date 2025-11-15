<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const form = reactive({
  title: '',
  category: '',
  image: ''
})

const submitForm = () => {
  const saved = JSON.parse(localStorage.getItem('artworks') || '[]')
  saved.push({ ...form })
  localStorage.setItem('artworks', JSON.stringify(saved))
  router.push('/gallery')
}
</script>

<template>
  <div class="container mt-4">
    <h2>Add New Artwork</h2>

    <form class="mt-3" @submit.prevent="submitForm">
      <input v-model="form.title" class="form-control mb-2" placeholder="Title" required>

      <input v-model="form.category" class="form-control mb-2" placeholder="Category" required>

      <input v-model="form.image" class="form-control mb-2" placeholder="Image URL" required>

      <button class="btn btn-primary mt-2">Submit</button>
    </form>
  </div>
</template>
