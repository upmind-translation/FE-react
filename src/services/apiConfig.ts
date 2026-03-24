export function getApiBaseUrl() {
  const baseUrl = import.meta.env.VITE_API_URL;

  if (!baseUrl) {
    throw new Error("Konfigurasi API tidak ditemukan");
  }

  return baseUrl;
}
