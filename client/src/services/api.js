import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    "http://localhost:5000/api",

  withCredentials: true,

  headers: {
    "Content-Type": "application/json"
  }
});

api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response) {
      return Promise.reject(
        error.response.data
      );
    }

    return Promise.reject({
      success: false,
      message:
        "Unable to connect to the server"
    });
  }
);

export default api;