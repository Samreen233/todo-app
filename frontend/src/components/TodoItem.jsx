import { useState } from 'react';
import { CheckCircle2, Circle, Trash2, Pencil, Check, X } from 'lucide-react';

const TodoItem = ({ item, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(item.title);

  const handleSave = () => {
    onEdit(item._id, editValue);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditValue(item.title);
    setIsEditing(false);
  };

  return (
    <div className="flex items-center justify-between rounded-xl border border-white/5 bg-slate-900 p-4 shadow-sm transition hover:shadow-md group">
      <div className="flex items-center gap-3 flex-1">
        {/* Toggle Status */}
        <button 
          onClick={() => onToggle(item._id, item.completed)} 
          className="text-indigo-500 hover:scale-110 transition"
        >
          {item.completed ? <CheckCircle2 className="text-emerald-500" /> : <Circle />}
        </button>

        {isEditing ? (
          <input
            autoFocus
            className="bg-slate-800 text-white border border-indigo-500 rounded px-2 py-1 outline-none flex-1"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          />
        ) : (
          <span className={`${item.completed ? 'text-slate-500 line-through' : 'text-slate-200'} font-medium transition-all`}>
            {item.title}
          </span>
        )}
      </div>

      <div className="flex items-center gap-2 ml-4">
        {isEditing ? (
          <>
            <button onClick={handleSave} className="text-emerald-500 hover:text-emerald-400">
              <Check size={18} />
            </button>
            <button onClick={handleCancel} className="text-slate-500 hover:text-slate-400">
              <X size={18} />
            </button>
          </>
        ) : (
          <>
            <button 
              onClick={() => setIsEditing(true)} 
              className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-indigo-400 transition"
            >
              <Pencil size={18} />
            </button>
            <button 
              onClick={() => onDelete(item._id)} 
              className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-red-500 transition"
            >
              <Trash2 size={18} />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TodoItem;