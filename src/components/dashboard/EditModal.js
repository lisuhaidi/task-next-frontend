import { useState } from 'react';

export default function EditModal({ task, onClose, onSave }) {
  const [title, setTitle] = useState(task.title.replace(/\[URGENT.*?\]\s*/, '')); 
  const [priority, setPriority] = useState(task.priority || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(task.id, title, priority);
  };

  return (
    // WRAPPER: Menggunakan GRID + PLACE-ITEMS-CENTER (Jurus Anti Gagal)
    // z-50: Paling depan
    // inset-0: Memenuhi layar
    <div className="fixed inset-0 z-50 grid place-items-center p-4">
      
      {/* KARTU: Animasi ditaruh di sini */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 relative animate-fade-in-down">
        
        {/* Header */}
        <h3 className="text-xl font-bold text-gray-800 mb-6">Edit Tugas</h3>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Input Judul */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Judul</label>
            <input 
              type="text" required
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all text-gray-800 placeholder-gray-400"
              value={title} onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Input Prioritas */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Prioritas</label>
            <div className="relative">
              <select 
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all text-gray-800 bg-white appearance-none"
                value={priority} onChange={(e) => setPriority(e.target.value)}
              >
                <option value="">Rendah</option>
                <option value="MEDIUM">Sedang</option>
                <option value="HIGH">Tinggi</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
          </div>

          {/* Tombol Aksi */}
          <div className="flex gap-3 pt-4 mt-2">
            <button 
              type="button" 
              onClick={onClose}
              className="flex-1 py-3 rounded-xl border border-gray-300 text-gray-600 font-semibold hover:bg-gray-50 transition-colors"
            >
              Batal
            </button>
            <button 
              type="submit"
              className="flex-1 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all active:scale-95"
            >
              Simpan
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}