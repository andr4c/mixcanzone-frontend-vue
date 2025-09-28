<script setup></script>

<template>
  <div class="container text-start">
    <div class="row justify-content-center align-items-center">
      <div class="col-12 mt-3">
        <h1 class="fw-bold">Contact us</h1>
        <hr />
      </div>

      <!-- Facebook -->
      <div class="col-4">
        <img
          alt="Facebook"
          class="img-fluid"
          src="@/assets/icons8-facebook-50.png"
        />
      </div>
      <div class="col-7">
        <div class="row align-items-center">
          <div class="col-12">
            <h2 class="fw-bold name">Mixcanzone</h2>
          </div>
        </div>
      </div>

      <!-- Instagram -->
      <div class="col-4">
        <img
          alt="Instagram"
          class="img-fluid"
          src="@/assets/icons8-instagram-50.png"
        />
      </div>
      <div class="col-7">
        <div class="row align-items-center">
          <div class="col-12">
            <h2 class="fw-bold name">@mix_canzone</h2>
          </div>
        </div>
      </div>

      <!-- Gmail -->
      <div class="col-4">
        <img alt="Gmail" class="img-fluid" src="@/assets/icons8-gmail-50.png" />
      </div>
      <div class="col-7">
        <div class="row align-items-center">
          <div class="col-12">
            <h2 class="fw-bold name">mix.canzone@gmail.com</h2>
          </div>
        </div>
      </div>

      <!-- Phone -->
      <div class="col-4">
        <img alt="Phone" class="img-fluid" src="@/assets/icons8-phone-50.png" />
      </div>
      <div class="col-7">
        <div class="row align-items-center">
          <div class="col-12">
            <h2 class="fw-bold name">+372 5454 1010</h2>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
h1 {
  color: black;
}

h2 {
  margin-left: -120px;
}
hr {
  width: 100%;
  border: 1px solid;
  color: black;
  margin: 0;
}

.container {
  background-color: #3dc8f3;
  height: 286px;
  width: 579px;
  margin-top: 150px;
  border-radius: 20px;
}

img {
  height: 50px;
  width: 50px;
}
</style>
