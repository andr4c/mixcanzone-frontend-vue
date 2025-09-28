<script setup>
import axios from "axios";
import { ref, onMounted } from "vue";
import Header from "@/components/Header.vue";
import { jwtDecode } from "jwt-decode";

const responseData = ref([]);
const responseStats = ref(null);

const storedToken = localStorage.getItem("token");
const tokenDecoded = jwtDecode(storedToken);

const username = tokenDecoded.sub;

onMounted(() => {
  const apiUrl = `/api/user/${username}/playlists`;
  axios.get(apiUrl).then((response) => {
    responseData.value = response.data;
  });
  console.log("midagi");
});

const handleButtonClick = () => {
  const apiUrl = `api/user/${username}/playlist-statistics`;
  axios.get(apiUrl).then((response) => {
    responseStats.value = response.data;
  });
  return responseData;
};

const deletePlaylist = (username, playlistId) => {
  const apiUrl = `/api/user/${username}/playlists/${playlistId}`;
  axios
    .delete(apiUrl)
    .then(() => {
      console.log("Playlist deleted successfully");
      const updatedApiUrl = `/api/user/${username}/playlists`;
      return axios.get(updatedApiUrl);
    })
    .then((response) => {
      responseData.value = response.data;
    })
    .catch((error) => {
      console.error("Error deleting playlist:", error);
    });
};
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
            <th scope="col">Name</th>
            <th scope="col">Songs</th>
            <th scope="col">ID</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(playlist, index) in responseData" :key="playlist.id">
            <th scope="row">{{ index + 1 }}</th>
            <td>{{ playlist.name }}</td>
            <td>{{ playlist.songs }}</td>
            <td>
              <button
                class="btn btn-danger"
                @click="deletePlaylist(username, playlist.id)"
              >
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
      <div class="container mt-4">
        <div class="d-flex justify-content-end">
          <button class="btn btn-primary" @click="handleButtonClick">
            Get top genre
          </button>
        </div>
        <div v-if="responseStats" class="mt-4">
          <h3>Top Genre Statistics</h3>
          <pre>{{ responseStats }}</pre>
        </div>
      </div>
    </div>
  </div>
</template>
