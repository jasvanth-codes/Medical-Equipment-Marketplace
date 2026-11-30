import axios from "axios";

const API = axios.create({
  baseURL: "https://medical-equipment-backend-9uie.onrender.com/api",
});

export default API;
