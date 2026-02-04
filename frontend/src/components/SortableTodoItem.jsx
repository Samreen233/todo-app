import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  GripVertical,
  Trash2,
  CheckCircle2,
  Circle,
  Edit3,
  Check,
  X,
} from "lucide-react";

const SortableTodoItem = ({ todo, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.title);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: todo._id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : 0,
  };

  const handleSave = () => {
    onEdit(todo._id, editValue);
    setIsEditing(false);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group flex items-center justify-between p-5 rounded-2xl border transition-all duration-300 ${
        isDragging
          ? "bg-indigo-600/20 border-indigo-500 scale-105 shadow-2xl z-50"
          : "bg-slate-900/40 border-white/5 hover:border-white/20"
      }`}
    >
      <div className="flex items-center gap-4 flex-1">
        {/* Drag Handle */}
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing text-slate-700 hover:text-indigo-400 p-1"
        >
          <GripVertical size={20} />
        </button>

        {/* Toggle Check Button */}
        <button
          onClick={() => onToggle(todo._id, todo.completed)}
          className="transition-transform active:scale-90"
        >
          {todo.completed ? (
            <CheckCircle2 className="text-emerald-500" size={22} />
          ) : (
            <Circle className="text-slate-700 hover:text-slate-500" size={22} />
          )}
        </button>

        {/* Title / Edit Input */}
        {isEditing ? (
          <input
            autoFocus
            className="bg-slate-800 border border-indigo-500/50 rounded-lg px-3 py-1 text-white outline-none w-full max-w-xs"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
          />
        ) : (
          <span
            className={`font-medium transition-all ${todo.completed ? "text-slate-600 line-through" : "text-slate-200"}`}
          >
            {todo.title}
          </span>
        )}
      </div>

      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="p-2 text-emerald-400 hover:bg-emerald-400/10 rounded-lg"
            >
              <Check size={18} />
            </button>
            <button
              onClick={() => {
                setIsEditing(false);
                setEditValue(todo.title);
              }}
              className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg"
            >
              <X size={18} />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="p-2 text-slate-500 hover:text-indigo-400 hover:bg-indigo-400/10 rounded-lg transition-colors"
            >
              <Edit3 size={18} />
            </button>
            <button
              onClick={() => onDelete(todo._id)}
              className="p-2 text-slate-500 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
            >
              <Trash2 size={18} />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default SortableTodoItem;
