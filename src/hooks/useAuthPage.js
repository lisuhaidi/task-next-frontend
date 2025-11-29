// ini untuk halaman Login dan Register

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthForm } from './useAuthForm'; // <--- Import Hook Kecil 1
import { useAuthAPI } from './useAuthAPI';   // <--- Import Hook Kecil 2

export function useAuthPage() {
  const router = useRouter();
  
  // --- PANGGIL HOOKS KITA ---
  const form = useAuthForm();
  const authAPI = useAuthAPI();

  // --- UI STATE (Hanya urusan tampilan) ---
  const [isLoginView, setIsLoginView] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [popup, setPopup] = useState({ show: false, message: '', type: '' });

  // --- EFEK ---
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) router.push('/dashboard');
  }, [router]);

  // --- HELPERS ---
  const showNotification = (message, type = 'success') => {
    setPopup({ show: true, message, type });
  };
  const closePopup = () => setPopup({ ...popup, show: false });

  const toggleView = () => {
    setIsLoginView(!isLoginView);
    form.resetForm(); // Bersihkan form saat pindah tab
  };

  // --- MAIN HANDLER (Otak Proses) ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (isLoginView) {
        // PROSES LOGIN
        const data = await authAPI.login(form.username, form.password);
        
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        
        showNotification(`Selamat datang kembali, ${data.user.username}!`, 'success');
        setTimeout(() => router.push('/dashboard'), 1500);

      } else {
        // PROSES REGISTER
        await authAPI.register(form.username, form.password);
        
        showNotification('Pendaftaran Berhasil! Silakan Login.', 'success');
        setIsLoginView(true); // Pindah ke tab login
        form.resetForm();     // Bersihkan form
      }
    } catch (error) {
      console.error(error);
      const pesanError = error.response?.data?.message || 'Terjadi kesalahan pada server.';
      showNotification(pesanError, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // --- RETURN COMBO (Siap saji untuk View) ---
  return {
    // UI State
    isLoginView, toggleView,
    isLoading,
    popup, closePopup,
    
    // Form Data & Handlers (Langsung dari hook form)
    ...form, // username, password, showPassword, setUsername, dll
    
    // Action
    handleSubmit
  };
}