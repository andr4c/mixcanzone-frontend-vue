<script setup>
import axios from "axios";
import { ref, onMounted } from "vue";
import Header from "@/components/Header.vue";

const responseData = ref([]);

onMounted(() => {
  axios.get("/api/songs").then((response) => {
    responseData.value = response.data;
  });
});
</script>

<template>
  <Header />
  <div
    class="container d-flex align-items-center justify-content-center"
    style="min-height: 100vh"
  >
    <div class="table-responsive fs-5 w-50">
      <table class="table table-light w-100">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Title</th>
            <th scope="col">Artist</th>
            <th scope="col">Genre</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(song, index) in responseData" :key="song.id">
            <th scope="row">{{ index + 1 }}</th>
            <td>{{ song.title }}</td>
            <td>{{ song.artist }}</td>
            <td>{{ song.genre }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
