import { createApp } from "vue";
import { library } from "@fortawesome/fontawesome-svg-core";
import { faBars } from "@fortawesome/free-solid-svg-icons";

import App from "./App.vue";

import router from "./router";

import axios from "axios";
import VueAxios from "vue-axios";

import "bootstrap";
import "./assets/base.scss";

library.add(faBars);

import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";

const app = createApp(App);

app.use(router);

app.use(VueAxios, axios);

app.component("font-awesome-icon", FontAwesomeIcon);

app.mount("#app");
