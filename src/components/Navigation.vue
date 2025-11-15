<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark px-3">
    <a class="navbar-brand" href="#">ArtGallery</a>

    <div>
      <router-link class="btn btn-outline-light me-2" to="/">Home</router-link>
      <router-link class="btn btn-outline-light me-2" to="/gallery">Gallery</router-link>
      <router-link class="btn btn-outline-light me-2" to="/add">Add Artwork</router-link>
      <router-link class="btn btn-outline-light" to="/api-art">API Art</router-link>
    </div>
  </nav>
</template>

<script>
export default {
    name: "Navigation",
}
</script>
<style scoped>
/* Optional: Adjust spacing and responsiveness */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>