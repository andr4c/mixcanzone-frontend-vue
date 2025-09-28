<script setup>
import { RouterLink } from "vue-router";
</script>

<template>
  <nav class="navbar navbar-expand-xxl fixed-top navbar-custom">
    <div class="container-fluid">
      <button
        class="navbar-toggler fs-1"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarcustom"
        aria-controls="navbarcustom"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <font-awesome-icon :icon="['fas', 'bars']" />
      </button>

      <div
        class="collapse navbar-collapse justify-content-end"
        id="navbarcustom"
      >
        <div class="navbar-nav fs-3 gap-5 me-2 fw-bold">
          <RouterLink to="/" class="nav-link me-5">Home</RouterLink>
          <RouterLink to="/about" class="nav-link me-5">About us</RouterLink>
          <RouterLink to="/playlist" class="nav-link me-5">Playlist</RouterLink>
          <RouterLink to="/signup" class="nav-link me-5">Sign Up</RouterLink>
          <RouterLink to="/signin" class="nav-link me-5">Sign in</RouterLink>
          <RouterLink to="/quiz" class="nav-link me-5">Quiz</RouterLink>
          <RouterLink to="/profile/:userName" class="nav-link me-5"
            >Profile</RouterLink
          >
        </div>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.nav-link {
  color: white;
  padding-bottom: 0px;
}

.navbar-toggler {
  border: none;
  color: black;
}
</style>
