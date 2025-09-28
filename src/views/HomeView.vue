<script setup>
import MainPageRight from "../components/MainPageRight.vue";
import MainPageLeft from "../components/MainPageLeft.vue";
import Header from "@/components/Header.vue";
</script>

<template>
  <Header />
  <div class="container-fluid">
    <div class="row d-flex align-items-stretch">
      <div class="col left">
        <MainPageLeft />
      </div>
      <div class="col right d-none d-lg-block">
        <MainPageRight />
      </div>
    </div>
  </div>
</template>

<style scoped>
.right {
  background-image: url("../assets/main_page_right.png");
  background-size: cover;
  min-height: 100vh;
}
</style>
