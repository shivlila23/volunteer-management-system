// One Axios instance used by the whole frontend to talk to the backend.
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

// Later (Stage 3) we will attach the login token here automatically.

export default api;
