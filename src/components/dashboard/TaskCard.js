import { CheckIcon, PencilIcon, TrashIcon } from '../icons/Icons';

export default function TaskCard({ task, onComplete, onDelete, onEdit }) {
  let borderColor = 'border-l-indigo-400';
  let priorityBadge = null;

  if (task.priority === 'HIGH') {
    borderColor = 'border-l-red-500';
    priorityBadge = <span className="bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded font-bold">TINGGI</span>;
  } else if (task.priority === 'MEDIUM') {
    borderColor = 'border-l-orange-400';
    priorityBadge = <span className="bg-orange-100 text-orange-700 text-xs px-2 py-0.5 rounded font-bold">SEDANG</span>;
  } else {
    priorityBadge = <span className="bg-blue-50 text-blue-600 text-xs px-2 py-0.5 rounded font-medium">RENDAH</span>;
  }

  return (
    <div className={`bg-white p-5 rounded-xl shadow-sm border border-gray-100 border-l-4 ${task.completed ? 'border-l-gray-300 opacity-60' : borderColor} transition-all hover:shadow-md flex justify-between items-center group`}>
      
      {/* KIRI: Text */}
      <div className="flex-1 mr-4">
        <div className="mb-1 flex gap-2">{priorityBadge}</div>
        <h3 className={`font-semibold text-lg ${task.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
          {task.title.replace(/\[URGENT.*?\]\s*/, '')}
        </h3>
      </div>
      
      {/* KANAN: Action Buttons */}
      <div className="flex items-center gap-2">
        
        {/* Tombol Edit (Hanya muncul jika belum selesai) */}
        {!task.completed && (
          <button 
            onClick={() => onEdit(task)}
            className="p-2 rounded-lg text-gray-400 hover:bg-yellow-50 hover:text-yellow-600 transition-colors"
            title="Edit"
          >
            <PencilIcon />
          </button>
        )}

        {/* Tombol Delete */}
        <button 
          onClick={() => onDelete(task.id)}
          className="p-2 rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-600 transition-colors"
          title="Hapus"
        >
          <TrashIcon />
        </button>

        {/* Tombol Selesai */}
        {!task.completed ? (
          <button 
            onClick={() => onComplete(task.id)}
            className="h-10 w-10 ml-2 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-green-500 hover:text-white transition-all shadow-sm"
            title="Tandai Selesai"
          >
            <CheckIcon />
          </button>
        ) : (
          <span className="ml-2 text-green-500"><CheckIcon /></span>
        )}
      </div>
    </div>
  );
}