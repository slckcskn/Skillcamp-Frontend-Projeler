import axios from 'axios';

export const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API !== 'false';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

// NOT: JWT HttpOnly cookie içinde tutulacak. Token'ı localStorage'a veya Redux state'ine koyma.
// CSRF koruması eklediğinde, sunucunun verdiği CSRF token'ını bu istemciye özel header ile ekleyebilirsin.
export function getApiError(error) {
  return error?.response?.data?.message || error?.message || 'Beklenmeyen bir hata oluştu.';
}
