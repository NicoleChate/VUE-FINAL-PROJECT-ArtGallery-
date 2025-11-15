<template>
  <div class="container text-center mt-5">
    <h1>Welcome to ArtGallery</h1>
    <p class="lead">Manage your artworks in one place.</p>

    <router-link to="/gallery" class="btn btn-primary btn-lg mt-3">
      View Gallery
    </router-link>
  </div>
</template>

<script>
export default {
  name: "Home",
}
</script>

<style scoped>
/* Optional styling */
</style>
