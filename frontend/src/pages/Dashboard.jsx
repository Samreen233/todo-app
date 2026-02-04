import { useState, useEffect } from "react";
import api from "../api/axios";
import { LayoutGrid, Loader2 } from "lucide-react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import SortableTodoItem from "../components/SortableTodoItem";

const Dashboard = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [isSyncing, setIsSyncing] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const { data } = await api.get("/todos");
      setTodos(data);
    } catch (err) {
      console.error("Failed to fetch tasks", err);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    try {
      const { data } = await api.post("/todos", { title: input });
      setTodos([data, ...todos]);
      setInput("");
    } catch (err) {
      console.error("Failed to add task", err);
    }
  };

  const handleToggle = async (id, currentStatus) => {
    try {
      const { data } = await api.put(`/todos/${id}`, {
        completed: !currentStatus,
      });
      setTodos(todos.map((t) => (t._id === id ? data : t)));
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/todos/${id}`);
      setTodos(todos.filter((t) => t._id !== id));
    } catch (err) {
      console.error("Failed to delete task", err);
    }
  };

  const handleEdit = async (id, newTitle) => {
    if (!newTitle.trim()) return;
    try {
      const { data } = await api.put(`/todos/${id}`, { title: newTitle });
      setTodos(todos.map((t) => (t._id === id ? data : t)));
    } catch (err) {
      console.error("Failed to edit task", err);
    }
  };

  const handleDragEnd = async (event) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      const oldIndex = todos.findIndex((t) => t._id === active.id);
      const newIndex = todos.findIndex((t) => t._id === over.id);
      const newOrder = arrayMove(todos, oldIndex, newIndex);
      setTodos(newOrder);

      setIsSyncing(true);
      try {
        await api.put("/todos/reorder", {
          newOrder: newOrder.map((t) => t._id),
        });
      } catch (err) {
        console.error("Sync failed", err);
      } finally {
        setIsSyncing(false);
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-500/40">
            <LayoutGrid className="text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-white tracking-tight italic">
              NEXUS_BOARD
            </h1>
            <p className="text-slate-500 text-sm">
              Drag to prioritize objectives.
            </p>
          </div>
        </div>
        {isSyncing && (
          <Loader2 className="animate-spin text-indigo-500" size={20} />
        )}
      </div>

      <form onSubmit={handleAdd} className="flex gap-3 mb-12">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter high-priority task..."
          className="flex-1 bg-slate-900 border border-white/5 rounded-2xl px-6 py-4 text-white focus:border-indigo-500 outline-none transition-all placeholder:text-slate-700"
        />
        <button className="bg-white text-black font-black px-8 rounded-2xl hover:bg-indigo-600 hover:text-white transition-all duration-300">
          ADD
        </button>
      </form>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={todos.map((t) => t._id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="grid gap-4">
            {todos.map((todo) => (
              <SortableTodoItem
                key={todo._id}
                todo={todo}
                onToggle={handleToggle}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
};

export default Dashboard;
