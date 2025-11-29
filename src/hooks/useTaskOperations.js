import { useState } from 'react';
import api from '../utils/api';

export function useTaskOperations(showNotification) {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // FETCH
  const fetchTasks = async () => {
    try {
      setIsLoading(true);
      const res = await api.get('/tasks');
      setTasks(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  // ADD
  const addTask = async (title, priority, onSuccess) => {
    try {
      const priorityToSend = priority === '' ? null : priority;
      await api.post('/tasks', { title, priority: priorityToSend });
      showNotification('Titah baru berhasil ditambahkan!', 'success');
      if (onSuccess) onSuccess(); // Callback, misal pindah tab
    } catch (err) {
      showNotification('Gagal menambah tugas.', 'error');
    }
  };

  // UPDATE STATUS
  const completeTask = async (id) => {
    try {
      await api.patch(`/tasks/${id}/complete`);
      setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: true } : t));
      showNotification('Kerja bagus! Tugas selesai.', 'success');
    } catch (err) {
      showNotification('Gagal update status.', 'error');
    }
  };

  // UPDATE ISI
  const updateTask = async (id, title, priority) => {
    try {
      const priorityToSend = priority === '' ? null : priority;
      await api.put(`/tasks/${id}`, { title, priority: priorityToSend });
      fetchTasks();
      showNotification('Tugas berhasil diperbarui!', 'success');
    } catch (err) {
      showNotification('Gagal mengupdate tugas.', 'error');
    }
  };

  // DELETE SINGLE
  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(prev => prev.filter(t => t.id !== id));
      showNotification('Tugas berhasil dimusnahkan.', 'success');
      return true; // Return true jika sukses
    } catch (err) {
      showNotification('Gagal menghapus tugas.', 'error');
      return false;
    }
  };

  // DELETE ALL
  const deleteAllTasks = async () => {
    try {
      await api.delete('/tasks');
      setTasks([]);
      showNotification('Kerajaan telah dibersihkan!', 'success');
      return true;
    } catch (err) {
      showNotification('Gagal menghapus semua data.', 'error');
      return false;
    }
  };

  return {
    tasks, isLoading, fetchTasks,
    addTask, completeTask, updateTask, deleteTask, deleteAllTasks
  };
}