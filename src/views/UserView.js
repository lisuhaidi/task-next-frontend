import { LogoutIcon, TrashIcon } from '../components/icons/Icons';

export default function UserView({ user, onLogout, onDeleteAll }) { // <--- Terima props onDeleteAll
  return (
    <div className="max-w-md mx-auto mt-8 animate-fade-in-down">
      <div className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100">
        <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
        
        <div className="px-8 pb-8 text-center relative">
          <div className="w-24 h-24 mx-auto -mt-12 bg-white rounded-full p-2 shadow-md">
            <div className="w-full h-full bg-gray-100 rounded-full flex items-center justify-center text-3xl font-bold text-indigo-600">
              {user?.username?.charAt(0).toUpperCase()}
            </div>
          </div>

          <h2 className="mt-4 text-2xl font-bold text-gray-800 capitalize">{user?.username}</h2>
          <p className="text-gray-400 text-sm">Penguasa Tugas</p>

           {/* --- DANGER ZONE --- */}
          <div className="mt-6 pt-6 border-t border-gray-100">
             <button 
              onClick={onDeleteAll}
              className="w-full text-red-500 text-sm font-medium hover:text-red-700 hover:bg-red-50 py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <TrashIcon /> Hapus Semua Tugas Saya
            </button>
          </div>

          <button 
            onClick={onLogout}
            className="mt-8 w-full border-2 border-indigo-100 text-indigo-600 font-bold py-3 rounded-xl hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2"
          >
            <LogoutIcon /> Logout
          </button>

        </div>
      </div>
      <p className="text-center text-gray-300 text-xs mt-6">Versi Aplikasi 1.0.0 • Kerajaan Backend</p>
    </div>
  );
}