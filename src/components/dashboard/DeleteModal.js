export default function DeleteModal({ isOpen, onClose, onConfirm, title, message }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in-down">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl p-6 m-4 border-t-4 border-red-500">
        
        {/* Ikon Peringatan */}
        <div className="flex justify-center mb-4">
          <div className="bg-red-100 p-3 rounded-full text-red-500">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
          </div>
        </div>

        {/* JUDUL DINAMIS */}
        <h3 className="text-xl font-bold text-gray-800 text-center mb-2">{title}</h3>
        
        {/* PESAN DINAMIS */}
        <p className="text-gray-500 text-center text-sm mb-6 whitespace-pre-line">
          {message}
        </p>

        <div className="flex gap-3">
          <button 
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
          >
            Batal
          </button>
          <button 
            onClick={onConfirm}
            className="flex-1 py-2.5 rounded-xl bg-red-600 text-white font-medium hover:bg-red-700 shadow-lg shadow-red-200 transition-all active:scale-95"
          >
            Ya, Hapus
          </button>
        </div>

      </div>
    </div>
  );
}