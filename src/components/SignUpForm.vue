<script setup>
import axios from "axios";
import { ref } from "vue";
import { RouterLink } from "vue-router";

const formData = {
  userName: "",
  firstName: "",
  lastName: "",
  email: "",
  password: "",
};

const responseMessage = ref(null);

const submitForm = () => {
  axios
    .post("/api/register", formData)
    .then((response) => {
      console.log("POST request response:", response);
      responseMessage.value = "Registration successful!";
    })
    .catch((error) => {
      console.error("POST request error:", error);
      responseMessage.value = "Registration failed. Please try again.";
    });
};
</script>

<template>
  <div
    class="container d-flex align-items-center justify-content-center"
    style="min-height: 100vh"
  >
    <div class="registration-form col-6 p-5 rounded-5">
      <h1 class="text-white mb-4 text-center fw-bold">Sign Up</h1>
      <form @submit.prevent="submitForm">
        <div class="mb-4">
          <label for="userName" class="form-label text-white fs-4"
            >Username</label
          >
          <input
            v-model="formData.userName"
            type="text"
            class="form-control form-control-lg"
            id="userName"
            required
          />
        </div>
        <div class="mb-4">
          <label for="firstName" class="form-label text-white fs-4"
            >First Name</label
          >
          <input
            v-model="formData.firstName"
            type="text"
            class="form-control form-control-lg"
            id="firstName"
            required
          />
        </div>
        <div class="mb-4">
          <label for="lastName" class="form-label text-white fs-4"
            >Last Name</label
          >
          <input
            v-model="formData.lastName"
            type="text"
            class="form-control form-control-lg"
            id="lastName"
            required
          />
        </div>
        <div class="mb-4">
          <label for="email" class="form-label text-white fs-4">Email</label>
          <input
            v-model="formData.email"
            type="email"
            class="form-control form-control-lg"
            id="email"
            required
          />
        </div>
        <div class="mb-4">
          <label for="password" class="form-label text-white fs-4"
            >Password</label
          >
          <input
            v-model="formData.password"
            type="password"
            class="form-control form-control-lg"
            id="password"
            required
          />
        </div>
        <div class="d-grid gap-2">
          <button
            type="submit"
            class="btn btn-primary btn-lg py-3 mt-2 fs-4 fw-bold"
          >
            Sign Up
          </button>
        </div>

        <div class="d-flex justify-content-center align-items-center mt-4">
          <span class="text-white fs-5">Already have an account?</span>
          <RouterLink to="/signin" class="btn btn-link fs-5"
            >Sign in</RouterLink
          >
        </div>
      </form>
      <div v-if="responseMessage" class="mt-3 alert alert-info">
        {{ responseMessage }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.container {
  margin-top: 50px;
  margin-bottom: 50px;
}
.registration-form {
  background-image: url("../assets/main_page_right.png");
}
</style>
