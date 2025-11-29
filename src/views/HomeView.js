import { useState } from 'react';
import TaskCard from '../components/dashboard/TaskCard';
import EditModal from '../components/dashboard/EditModal'; // Import Modal

export default function HomeView({ tasks, isLoading, onComplete, onNavigateAdd, onDelete, onUpdate }) {
  const [editingTask, setEditingTask] = useState(null); // State untuk menyimpan task yang sedang diedit

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in-down">
      
      {/* MODAL EDIT: Muncul jika editingTask tidak null */}
      {editingTask && (
        <EditModal 
          task={editingTask} 
          onClose={() => setEditingTask(null)} 
          onSave={(id, title, priority) => {
            onUpdate(id, title, priority);
            setEditingTask(null); // Tutup modal setelah save
          }}
        />
      )}

      {/* Header */}
      <header className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Tugas Saya</h2>
          <p className="text-gray-500 text-sm">Selesaikan misi hari ini, Tuanku.</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-full shadow-sm text-sm font-medium text-indigo-600 border border-indigo-100">
          {tasks.filter(t => !t.completed).length} Tersisa
        </div>
      </header>

      {/* Content */}
      {isLoading ? (
        <p className="text-center text-gray-400 py-10">Mengambil data kerajaan...</p>
      ) : tasks.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-gray-300">
          <p className="text-gray-400">Belum ada tugas.</p>
          <button onClick={onNavigateAdd} className="mt-2 text-indigo-600 font-medium hover:underline">Buat Tugas Baru</button>
        </div>
      ) : (
        <div className="grid gap-4">
          {tasks.map((task) => (
            <TaskCard 
              key={task.id} 
              task={task} 
              onComplete={onComplete}
              onDelete={onDelete} // Pass fungsi delete
              onEdit={setEditingTask} // Pass fungsi edit (buka modal)
            />
          ))}
        </div>
      )}
    </div>
  );
}