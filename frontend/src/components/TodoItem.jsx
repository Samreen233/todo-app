import { CheckCircle2, Circle, Trash2 } from 'lucide-react';

const TodoItem = ({ item, onToggle, onDelete }) => {
  return (
    <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div className="flex items-center gap-3">
        <button onClick={() => onToggle(item.id)} className="text-blue-500">
          {item.completed ? <CheckCircle2 className="text-green-500" /> : <Circle />}
        </button>
        <span className={`${item.completed ? 'text-gray-400 line-through' : 'text-gray-700'} font-medium`}>
          {item.title}
        </span>
      </div>
      <button onClick={() => onDelete(item.id)} className="text-gray-300 hover:text-red-500 transition">
        <Trash2 size={18} />
      </button>
    </div>
  );
};

export default TodoItem;
