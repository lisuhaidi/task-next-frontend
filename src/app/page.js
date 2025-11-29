'use client';

// Import "Otak" kita yang sudah dipecah-pecah
import { useAuthPage } from '../hooks/useAuthPage';
import Popup from '../components/Popup';

export default function AuthPage() {
  // PANGGIL HOOK:
  // Hook ini sudah menggabungkan useAuthForm + useAuthAPI di belakang layar
  const {
    // State UI
    isLoginView, toggleView, isLoading,
    popup, closePopup,
    
    // Data Form (Dari useAuthForm)
    username, setUsername,
    password, setPassword,
    showPassword, togglePasswordVisibility, 
    
    // Action (Dari useAuthAPI -> useAuthPage)
    handleSubmit
  } = useAuthPage();

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-4 sm:p-6">
      
      {/* Popup Notification */}
      {popup.show && (
        <Popup message={popup.message} type={popup.type} onClose={closePopup} />
      )}

      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl transition-all duration-300 hover:shadow-xl">
        
        {/* Header */}
        <div className="bg-gray-50 px-6 pt-6 pb-2 text-center sm:p-8">
          <h1 className="text-2xl font-extrabold text-gray-800 sm:text-3xl">
            {isLoginView ? 'Selamat Datang' : 'Buat Akun'}
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            {isLoginView ? 'Kelola kerajaan dalam genggaman.' : 'Mulai atur tugas Tuanku.'}
          </p>
        </div>

        {/* Form Body */}
        <div className="px-6 pt-4 pb-6 sm:p-8">
          
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            
            {/* Input Username */}
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Username</label>
              <input 
                type="text" 
                required
                autoComplete="username"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 transition-all"
                placeholder="Masukkan username..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            {/* Input Password */}
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  required
                  autoComplete={isLoginView ? "current-password" : "new-password"}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 text-base text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 transition-all"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                
                {/* Tombol Mata */}
                <button
                  type="button"
                  onClick={togglePasswordVisibility} // Panggil fungsi toggle dari hook
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-indigo-600 transition-colors focus:outline-none"
                >
                  {showPassword ? (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Tombol Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full transform rounded-lg px-4 py-3.5 font-bold text-white shadow-md transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-indigo-300
                ${isLoading 
                  ? 'cursor-not-allowed bg-gray-400' 
                  : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 hover:shadow-lg'
                }`}
            >
              {isLoading ? 'Memproses...' : (isLoginView ? 'Masuk Sekarang' : 'Daftar Sekarang')}
            </button>
          </form>

          {/* Toggle Link (Login <-> Register) */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              {isLoginView ? 'Belum punya akun?' : 'Sudah punya akun?'}
              <button 
                onClick={toggleView}
                className="ml-2 inline-block font-semibold text-indigo-600 hover:text-indigo-800 active:text-indigo-900 transition-colors p-1"
              >
                {isLoginView ? 'Daftar di sini' : 'Login di sini'}
              </button>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}