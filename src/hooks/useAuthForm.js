// ini untuk halaman Login dan Register

import { useState } from 'react';

export function useAuthForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const resetForm = () => {
    setUsername('');
    setPassword('');
    setShowPassword(false); // Reset mata juga biar aman
  };

  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  return {
    username, setUsername,
    password, setPassword,
    showPassword, 
    togglePasswordVisibility,
    resetForm
  };
}