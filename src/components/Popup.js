'use client';

import { useEffect } from 'react';

export default function Popup({ message, type, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const isSuccess = type === 'success';
  // Gunakan warna solid sedikit transparan biar teks lebih jelas
  const bgColor = isSuccess ? 'bg-green-600/95' : 'bg-red-600/95';

  const icon = isSuccess ? (
    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
  ) : (
    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12"></path></svg>
  );

  return (
    // Container Luar: Menguasai lebar layar, Flexbox Center
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-8 pointer-events-none">
      
      {/* Box Popup: Animasi Slide Down */}
      <div className={`${bgColor} animate-fade-in-down text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-3 pointer-events-auto min-w-[300px] justify-between border border-white/20`}>
        
        <div className="flex items-center gap-3">
          {icon}
          <span className="font-medium text-sm tracking-wide">{message}</span>
        </div>
        
        <button onClick={onClose} className="ml-4 text-white/70 hover:text-white transition-colors">
          ✕
        </button>

      </div>
    </div>
  );
}