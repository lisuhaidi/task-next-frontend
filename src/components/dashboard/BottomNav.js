import { HomeIcon, AddIcon, UserIcon } from '../icons/Icons';

export default function BottomNav({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'home', label: 'Home', icon: <HomeIcon /> },
    { id: 'add', label: 'Add', icon: <AddIcon /> },
    { id: 'user', label: 'User', icon: <UserIcon /> },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-30 flex justify-around p-3 pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors
            ${activeTab === tab.id ? 'text-indigo-600' : 'text-gray-400'}`}
        >
          {tab.icon}
          <span className="text-[10px] font-medium uppercase tracking-wider">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}