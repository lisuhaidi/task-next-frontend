// ini untuk halaman Login dan Register

import api from '../utils/api';

export function useAuthAPI() {
  // Fungsi Login Murni
  const login = async (username, password) => {
    const res = await api.post('/auth/login', { username, password });
    return res.data; // Mengembalikan { token, user }
  };

  // Fungsi Register Murni
  const register = async (username, password) => {
    const res = await api.post('/auth/register', { username, password });
    return res.data;
  };

  return { login, register };
}