import axios from 'axios';

// GANTI URL HARDCODED DENGAN INI
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000',
});

// 1. REQUEST INTERCEPTOR (Kirim Token)
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// 2. RESPONSE INTERCEPTOR (Cek Error 401) <--- INI TAMBAHANNYA
api.interceptors.response.use(
  (response) => response, // Kalau sukses, biarkan lewat
  (error) => {
    // Kalau Errornya 401 (Unauthorized / Token Expired / Token Salah)
    if (error.response && error.response.status === 401) {
      if (typeof window !== 'undefined') {
        // Hapus data sampah
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        
        // Paksa pindah ke halaman Login
        // Kita pakai window.location agar halaman refresh total
        window.location.href = '/'; 
      }
    }
    return Promise.reject(error);
  }
);

export default api;