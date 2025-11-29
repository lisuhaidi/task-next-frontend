import { useState, useEffect } from 'react';
import { useAuth } from './useAuth'; // <--- Import Hook Kecil
import { useTaskOperations } from './useTaskOperations'; // <--- Import Hook Kecil

export function useDashboard() {
  // --- UI STATE (Tabs & Popup) ---
  const [activeTab, setActiveTab] = useState('home');
  const [popup, setPopup] = useState({ show: false, message: '', type: '' });
  
  // Helper Popup
  const showNotification = (message, type = 'success') => {
    setPopup({ show: true, message, type });
  };
  const closePopup = () => setPopup({ ...popup, show: false });

  // --- PANGGIL HOOKS LOGIC ---
  const { user, logout } = useAuth(showNotification);
  const taskOps = useTaskOperations(showNotification);

  // --- MODAL STATES ---
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [showDeleteAllModal, setShowDeleteAllModal] = useState(false);

  // --- EFFECTS ---
  // Fetch tasks saat user login / pindah ke tab home
  useEffect(() => {
    if (user && activeTab === 'home') {
      taskOps.fetchTasks();
    }
  }, [user, activeTab]);

  // --- WRAPPER ACTIONS (Menghubungkan UI dengan Logic) ---
  
  const handleAddTask = (title, priority) => {
    taskOps.addTask(title, priority, () => setActiveTab('home'));
  };

  // Logic Confirm Delete Single
  const triggerDelete = (id) => {
    const target = taskOps.tasks.find(t => t.id === id);
    if (target) setTaskToDelete(target);
  };

  const confirmDelete = async () => {
    if (!taskToDelete) return;
    const success = await taskOps.deleteTask(taskToDelete.id);
    if (success) setTaskToDelete(null);
  };

  // Logic Confirm Delete All
  const triggerDeleteAll = () => {
    if (taskOps.tasks.length === 0) {
      showNotification('Tidak ada tugas untuk dihapus.', 'error');
      return;
    }
    setShowDeleteAllModal(true);
  };

  const confirmDeleteAll = async () => {
    const success = await taskOps.deleteAllTasks();
    if (success) setShowDeleteAllModal(false);
  };

  // --- RETURN COMBO ---
  return {
    // UI Data
    activeTab, setActiveTab,
    popup, closePopup,
    user,
    
    // Task Data (dari hook taskOps)
    tasks: taskOps.tasks,
    isLoading: taskOps.isLoading,

    // Modal States
    taskToDelete, setTaskToDelete,
    showDeleteAllModal, setShowDeleteAllModal,

    // Actions
    logout,
    addTask: handleAddTask,
    completeTask: taskOps.completeTask,
    updateTask: taskOps.updateTask,
    
    // Delete Actions
    triggerDelete, confirmDelete,
    triggerDeleteAll, confirmDeleteAll
  };
}