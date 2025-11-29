import { HomeIcon, AddIcon, UserIcon, LogoutIcon } from '../icons/Icons';

export default function Sidebar({ activeTab, setActiveTab, onLogout }) {
  const tabs = [
    { id: 'home', label: 'Home', icon: <HomeIcon /> },
    { id: 'add', label: 'Tambah Tugas', icon: <AddIcon /> },
    { id: 'user', label: 'Profile', icon: <UserIcon /> },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200 h-screen fixed left-0 top-0 z-20">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-indigo-600 tracking-tight">Tugasmu, <span className="text-gray-800">Li</span></h1>
        <p className="text-xs text-gray-400 mt-1">Kelola tugas kerajaan</p>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium
              ${activeTab === tab.id ? 'bg-indigo-50 text-indigo-600 shadow-sm' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`}
          >
            {tab.icon}
            <span className="capitalize">{tab.label}</span>
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-gray-200">
        <button onClick={onLogout} className="flex items-center gap-2 text-red-500 hover:text-red-700 w-full px-4 py-2 text-sm font-medium transition-colors">
          <LogoutIcon /> Logout
        </button>
      </div>
    </aside>
  );
}