<template>
  <div>
    <!-- Navigation Bar -->
    <Navigation />

    <!-- Page content will be injected here -->
    <router-view class="py-4"></router-view>

    <!-- Footer -->
    <Footer />
  </div>
</template>

<script>
import Navigation from './components/Navigation.vue'
import Footer from './components/Footer.vue'

export default {
  name: 'App',
  components: {
    Navigation,
    Footer
  }
}
</script>

<style>
/* Optional: Add global styles here */
body {
  background-color: #f8f9fa; /* light gray background for nice contrast */
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
</style>
