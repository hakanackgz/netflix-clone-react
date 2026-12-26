import axios from "axios";

// TMDB iki tür anahtar verir:
// - API Read Access Token (uzun, "eyJ..." ile başlar) -> Authorization başlığıyla gönderilir
// - API Key (32 karakter) -> api_key parametresiyle gönderilir
const key = import.meta.env.VITE_API_KEY || "";
const isV3Key = /^[a-f0-9]{32}$/i.test(key);

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  headers: {
    accept: "application/json",
    // bütün isteklere erişim tokenını ekler
    ...(isV3Key ? {} : { Authorization: `Bearer ${key}` }),
  },
  params: isV3Key ? { api_key: key } : {},
});

export default api;
