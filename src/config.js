// Backend server address, read at build time from VITE_API_BASE_URL
// (e.g. "https://api.example.com"). Falls back to the local backend.
const API_ORIGIN = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080"
).replace(/\/+$/, "");

export const API_BASE_URL = `${API_ORIGIN}/api/v1`;
