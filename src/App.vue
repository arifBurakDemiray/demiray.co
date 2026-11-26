<template>
  <div class="bg-demiray min-h-screen">
    <Navbar />
    <router-view />
    <ConsentBanner />
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue';
import ConsentBanner from './components/ConsentBanner.vue';
export default {
  name: 'App',
  components: {
    Navbar,
    ConsentBanner
  }
};
</script>
