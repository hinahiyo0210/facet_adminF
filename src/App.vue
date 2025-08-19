<template>
  <div class="main_wrapper">
    <MainHeader />
    <TopPage />
  </div>
</template>

<script>
import MainHeader from '@/components/MainHeader.vue'
import TopPage from '@/pages/TopPage.vue'

export default {
  name: 'App',
  components: {
    MainHeader,
    TopPage
  },
  data() {
    return {
      loading: false
    }
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

body {
  margin: 0;
}

.main_wrapper {
  background-color: #ddd;
  padding: 50px 300px;
}
</style>
