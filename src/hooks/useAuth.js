// ini untuk halaman dashboard

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export function useAuth(showNotification) {
  const router = useRouter();
  const [user, setUser] = useState(null);

  // Cek Login saat mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token) {
      router.push('/');
    } else if (userData) {
      setUser(JSON.parse(userData));
    }
  }, [router]);

  const logout = () => {
    const userName = user?.username || 'Tuanku';
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    if (showNotification) showNotification(`Sampai jumpa, ${userName}!`, 'success');
    
    setTimeout(() => router.push('/'), 1000);
  };

  return { user, logout };
}