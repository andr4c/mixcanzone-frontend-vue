<script setup>
import Header from "@/components/Header.vue";
import AboutUsTeam from "@/components/AboutUsTeam.vue";
import AboutUsMission from "@/components/AboutUsMission.vue";
import AboutUsContact from "@/components/AboutUsContact.vue";
</script>

<template>
  <h1 class="fw-bold text-center">About us</h1>
  <div class="page-container">
    <Header />
    <div class="container-fluid">
      <div class="row d-flex align-items-stretch">
        <div class="col left">
          <AboutUsTeam />
        </div>
        <div class="col right d-none d-lg-block">
          <AboutUsMission />
          <AboutUsContact />
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.page-container {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.fw-bold {
  color: black;
}
</style>
