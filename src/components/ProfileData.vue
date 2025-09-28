<script setup>
import axios from "axios";
import { ref, onMounted } from "vue";
import { jwtDecode } from "jwt-decode";
import router from "@/router";

const responseData = ref([]);
const profileData = ref(null);

const storedToken = localStorage.getItem("token");
const tokenDecoded = jwtDecode(storedToken);

const username = tokenDecoded.sub;

onMounted(async () => {
  try {
    const dogResponse = await axios.get("/api/dog");
    responseData.value = dogResponse.data.message;
  } catch (error) {
    console.error("Error fetching data from Dog API:", error);
  }

  try {
    if (username) {
      const profileResponse = await axios.get(`/api/user/profile/${username}`);
      profileData.value = profileResponse.data;
    } else {
      console.error("Username is undefined");
    }
  } catch (error) {
    console.error("Error fetching profile data:", error);
  }
});

const deleteUser = async () => {
  const isConfirmed = window.confirm(
    "Are you sure you want to delete your account? This action is irreversible."
  );

  if (!isConfirmed) {
    // User cancelled the deletion
    return;
  }

  try {
    const apiUrl = `/api/user/${username}`;
    await axios.delete(apiUrl);

    console.log("User deleted successfully");

    router.push("/");
  } catch (error) {
    console.error("Error deleting account:", error);
  }
};
</script>

<template>
  <section class="bg-light">
    <div class="container">
      <div class="row">
        <div class="col-lg-12 mb-4 mb-sm-5">
          <div class="card card-style1 border-0">
            <div class="card-body p-1-9 p-sm-2-3 p-md-6 p-lg-7">
              <div class="row align-items-center">
                <div class="col-lg-6 mb-4 mb-lg-0">
                  <img :src="responseData" alt="..." />
                </div>
                <div class="col-lg-6 px-xl-10">
                  <div
                    class="bg-secondary d-lg-inline-block py-1-9 px-1-9 px-sm-6 mb-1-9 rounded"
                  >
                    <h3 class="h2 text-white mb-0">
                      Hello,
                      {{ profileData ? profileData.firstName : "Loading..." }}!
                    </h3>
                  </div>
                  <ul class="list-unstyled mb-1-9">
                    <li class="mb-2 mb-xl-3 display-28">
                      <span
                        class="display-26 text-secondary me-2 font-weight-600"
                        >Username:</span
                      >
                      {{ profileData ? profileData.userName : "Loading..." }}
                    </li>
                    <li class="mb-2 mb-xl-3 display-28">
                      <span
                        class="display-26 text-secondary me-2 font-weight-600"
                        >First name:</span
                      >
                      {{ profileData ? profileData.firstName : "Loading..." }}
                    </li>
                    <li class="mb-2 mb-xl-3 display-28">
                      <span
                        class="display-26 text-secondary me-2 font-weight-600"
                        >Last name</span
                      >
                      {{ profileData ? profileData.lastName : "Loading..." }}
                    </li>
                  </ul>
                  <ul class="social-icon-style1 list-unstyled mb-0 ps-0">
                    <li>
                      <a href="#!"><i class="ti-twitter-alt"></i></a>
                    </li>
                    <li>
                      <a href="#!"><i class="ti-facebook"></i></a>
                    </li>
                    <li>
                      <a href="#!"><i class="ti-pinterest"></i></a>
                    </li>
                    <li>
                      <a href="#!"><i class="ti-instagram"></i></a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="container mt-4">
        <div class="d-flex justify-content-end">
          <button class="btn btn-danger" @click="deleteUser">
            Delete account
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
img {
  border-radius: 15px;
  width: 100%;
  height: auto;
}
body {
  margin-top: 20px;
}
.card-style1 {
  box-shadow: 0px 0px 10px 0px rgb(89 75 128 / 9%);
}
.border-0 {
  border: 0 !important;
}
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  word-wrap: break-word;
  background-color: #8fd4e9;
  background-clip: border-box;
  border: 1px solid rgba(0, 0, 0, 0.125);
  border-radius: 0.75rem;
}

section {
  padding: 120px 0;
  overflow: hidden;
}

.text-secondary {
  color: #15395a !important;
}
.font-weight-600 {
  font-weight: 600;
}
.display-26 {
  font-size: 1.3rem;
}

@media screen and (min-width: 992px) {
  .p-lg-7 {
    padding: 4rem;
  }
}
@media screen and (min-width: 768px) {
  .p-md-6 {
    padding: 3.5rem;
  }
}
@media screen and (min-width: 576px) {
  .p-sm-2-3 {
    padding: 2.3rem;
  }
}
.p-1-9 {
  padding: 1.9rem;
}

.bg-secondary {
  background: #15395a !important;
}
@media screen and (min-width: 576px) {
  .px-sm-6 {
    padding-right: 3.5rem;
  }
}
@media screen and (min-width: 576px) {
  .px-sm-6 {
    padding-left: 3.5rem;
  }
}
.px-1-9 {
  padding-right: 1.9rem;
}
.px-1-9 {
  padding-left: 1.9rem;
}
.py-1-9 {
  padding-bottom: 1.9rem;
}
.py-1-9 {
  padding-top: 1.9rem;
}
.mb-1-9 {
  margin-bottom: 1.9rem;
}
@media (min-width: 992px) {
  .d-lg-inline-block {
    display: inline-block !important;
  }
}
.rounded {
  border-radius: 0.75rem !important;
}
</style>
