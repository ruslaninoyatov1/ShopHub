import axios from "axios";

export const apiBaseURL = import.meta.env.VITE_API_BASE_URL || "/api";

export const api = axios.create({
  baseURL: apiBaseURL
});
