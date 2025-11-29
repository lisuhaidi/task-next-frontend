'use client';

// 1. IMPORT OTAKNYA (HOOK)
import { useDashboard } from '../../hooks/useDashboard';

// 2. IMPORT KOMPONEN UI
import Popup from '../../components/Popup';
import DeleteModal from '../../components/dashboard/DeleteModal';
import Sidebar from '../../components/dashboard/Sidebar';
import BottomNav from '../../components/dashboard/BottomNav';
import HomeView from '../../views/HomeView';
import AddView from '../../views/AddView';
import UserView from '../../views/UserView';

export default function Dashboard() {
  // 3. PANGGIL HOOK (Satu baris untuk semua logika)
  const {
    // State UI
    activeTab, setActiveTab,
    popup, closePopup,
    
    // Data
    user, tasks, isLoading,
    
    // State Modal
    taskToDelete, setTaskToDelete,
    showDeleteAllModal, setShowDeleteAllModal,

    // Actions (Fungsi-fungsi)
    addTask, completeTask, updateTask,
    triggerDelete, confirmDelete,
    triggerDeleteAll, confirmDeleteAll,
    logout
  } = useDashboard();

  // 4. RENDER TAMPILAN (Sama persis seperti sebelumnya, tapi tanpa logika ruwet)
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      
      {/* Global Popup Notification */}
      {popup.show && (
        <Popup message={popup.message} type={popup.type} onClose={closePopup} />
      )}

      {/* Modal Hapus SATU Tugas */}
      <DeleteModal 
        isOpen={!!taskToDelete} 
        onClose={() => setTaskToDelete(null)}
        onConfirm={confirmDelete}
        title="Hapus Tugas?"
        message={`Apakah Tuanku yakin ingin menghapus tugas "${taskToDelete?.title.replace(/\[URGENT.*?\]\s*/, '')}"?`}
      />

      {/* Modal Hapus SEMUA Tugas */}
      <DeleteModal 
        isOpen={showDeleteAllModal} 
        onClose={() => setShowDeleteAllModal(false)}
        onConfirm={confirmDeleteAll}
        title="⚠️ MUSNAHKAN SEMUA?"
        message={`Peringatan! Tuanku akan menghapus ${tasks.length} tugas sekaligus.\nData yang hilang tidak bisa dikembalikan.`}
      />

      {/* Navigasi */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={logout} />
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Area Konten Utama */}
      <main className="flex-1 md:ml-64 p-4 pb-24 md:p-8">
        
        {activeTab === 'home' && (
          <HomeView 
            tasks={tasks} 
            isLoading={isLoading} 
            onComplete={completeTask} 
            onNavigateAdd={() => setActiveTab('add')}
            onDelete={triggerDelete} 
            onUpdate={updateTask} 
          />
        )}

        {activeTab === 'add' && (
          <AddView onAddTask={addTask} />
        )}

        {activeTab === 'user' && (
          <UserView 
            user={user} 
            onLogout={logout} 
            onDeleteAll={triggerDeleteAll} 
          />
        )}

      </main>
    </div>
  );
}