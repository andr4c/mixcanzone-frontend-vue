<template>
  <div class="container text-start">
    <div class="row justify-content-center">
      <div class="col-8">
        <img
          alt="Website logo"
          class="img-fluid mt-5"
          src="@/assets/mixcanzone_logo.png"
        />
      </div>
      <div class="col-8 mt-5">
        <h1 class="fw-bold">Discover Your Music DNA: Test-Driven Playlists</h1>
      </div>
      <div class="col-8">
        <h2>Answer a few questions, groove to your unique playlist</h2>
      </div>
      <div class="col-8 fs-4 mt-4">
        <p>
          Welcome to Mixcanzone - answer a few questions about yourself and get
          a generated playlist just for you. Say goodbye to generic playlists
          and hello to music made just for you!
        </p>
      </div>
      <div class="col-8 fs-4 mt-3">
        <a class="btn btn-primary btn-lg" href="/quiz" role="button"
          >Get started</a
        >
      </div>
    </div>
  </div>
</template>

<style>
.btn-lg {
  background-color: #4895ef;
}
</style>
<script setup>
import { RouterLink } from "vue-router";
</script>
