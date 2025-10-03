import axios from "axios";

export const axiosInstance = axios.create({
  baseURL:
    import.meta.env.MODE === "development"
      ? "http://localhost:3000/api" // local dev
      : import.meta.env.VITE_API_URL, // backend URL in production
  withCredentials: true, // keep cookies/auth headers
});
