<script setup>
import { ref, onMounted } from 'vue'

const results = ref([])

onMounted(async () => {
  const res = await fetch('https://api.artic.edu/api/v1/artworks')
  const data = await res.json()
  results.value = data.data
})
</script>

<template>
  <div class="container mt-4">
    <h2>Art From API</h2>

    <p v-if="results.length === 0">Loading...</p>

    <ul class="list-group mt-3">
      <li class="list-group-item" v-for="art in results" :key="art.id">
        {{ art.title }}
      </li>
    </ul>
  </div>
</template>
