import { useState } from 'react';

export default function AddView({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddTask(title, priority);
  };

  return (
    <div className="max-w-lg mx-auto mt-4 animate-fade-in-down">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Tambah Titah Baru</h2>
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Judul Tugas</label>
            <input 
              type="text" required
              placeholder="Contoh: Periksa Lumbung Padi"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all text-gray-800 placeholder-gray-400"
              value={title} onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tingkat Prioritas</label>
            <div className="relative">
              <select 
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all text-gray-800 bg-white appearance-none"
                value={priority} onChange={(e) => setPriority(e.target.value)}
              >
                <option value="">Priority Rendah (Santai)</option>
                <option value="MEDIUM">Priority Sedang (Perlu Perhatian)</option>
                <option value="HIGH">Priority Tinggi (Gawat Darurat!)</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:shadow-xl hover:-translate-y-1 transition-all active:scale-95">
              Simpan Tugas
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}