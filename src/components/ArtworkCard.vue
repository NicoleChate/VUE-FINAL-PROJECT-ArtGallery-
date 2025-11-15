<template>
  <div class="card h-100">
    <img :src="image" class="card-img-top" alt="Artwork image" />

    <div class="card-body">
      <h5 class="card-title">{{ title }}</h5>
      <p class="text-muted">{{ category }}</p>

      <button class="btn btn-warning btn-sm me-2" @click="$emit('edit')">Edit</button>
      <button class="btn btn-danger btn-sm" @click="$emit('delete')">Delete</button>
    </div>
  </div>
</template>

<script>
export default {
  props: ['title', 'image', 'category']
}
</script>
