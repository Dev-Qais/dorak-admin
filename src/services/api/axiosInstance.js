import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://rut-humility-pony.ngrok-free.dev/api/v1",
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

export default axiosInstance;
