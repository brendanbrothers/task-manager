"use client";

import { useState, useEffect } from "react";
import TaskItem from "./components/TaskItem";
import ConfirmModal from "./components/ConfirmModal";
import EditTaskModal from "./components/EditTaskModal";

interface Task {
  id: number;
  title: string;
  description?: string | null;
  dueDate?: string | null;
  completed: boolean;
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);

  // State for delete confirmation
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  // State for edit modal
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);

  useEffect(() => {
    fetch("/api/tasks")
      .then((res) => res.json())
      .then((data) => {
        setTasks(data);
        setIsLoading(false);
      });
  }, []);

  const addTask = async () => {
    if (isAdding || !newTaskTitle.trim()) return;
    setIsAdding(true);

    try {
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTaskTitle }),
      });
      const newTask = await res.json();
      setTasks((prev) => [newTask, ...prev]);
      setNewTaskTitle("");
    } finally {
      setIsAdding(false);
    }
  };

  const toggleTask = async (id: number) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    const res = await fetch(`/api/tasks/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !task.completed }),
    });
    const updated = await res.json();
    setTasks(tasks.map((t) => (t.id === id ? updated : t)));
  };

  // Delete handlers
  const handleDeleteClick = (task: Task) => {
    setTaskToDelete(task);
  };

  const confirmDelete = async () => {
    if (!taskToDelete) return;

    await fetch(`/api/tasks/${taskToDelete.id}`, { method: "DELETE" });
    setTasks(tasks.filter((t) => t.id !== taskToDelete.id));
    setTaskToDelete(null);
  };

  const cancelDelete = () => {
    setTaskToDelete(null);
  };

  // Edit handlers
  const handleEditClick = (task: Task) => {
    setTaskToEdit(task);
  };

  const saveEdit = async (data: { title: string; description?: string | null; dueDate?: string | null }) => {
    if (!taskToEdit) return;

    const res = await fetch(`/api/tasks/${taskToEdit.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: data.title,
        description: data.description,
        dueDate: data.dueDate ? new Date(data.dueDate).toISOString() : null,
      }),
    });
    const updated = await res.json();
    setTasks(tasks.map((t) => (t.id === taskToEdit.id ? updated : t)));
    setTaskToEdit(null);
  };

  const cancelEdit = () => {
    setTaskToEdit(null);
  };

  if (isLoading) {
    return (
      <main className="p-8 max-w-md mx-auto">
        <p>Loading...</p>
      </main>
    );
  }

  return (
    <main className="p-8 max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-6">Task Manager</h1>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          placeholder="Add a new task..."
          className="flex-1 px-3 py-2 border rounded"
        />
        <button
          onClick={addTask}
          disabled={isAdding}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Add
        </button>
      </div>

      <div className="space-y-2">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            title={task.title}
            completed={task.completed}
            onToggle={() => toggleTask(task.id)}
            onDelete={() => handleDeleteClick(task)}
            onEdit={() => handleEditClick(task)}
          />
        ))}
      </div>

      <p className="mt-4 text-sm text-gray-500">
        {tasks.filter((t) => t.completed).length} of {tasks.length} completed
      </p>

      <div className="mt-6 text-center">
        <a
          href="/details"
          className="text-blue-500 hover:text-blue-600 underline"
        >
          Show Details
        </a>
      </div>

      {/* Delete confirmation modal */}
      <ConfirmModal
        isOpen={taskToDelete !== null}
        title="Delete Task"
        message={`Are you sure you want to delete "${taskToDelete?.title}"?`}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />

      {/* Edit task modal */}
      <EditTaskModal
        isOpen={taskToEdit !== null}
        currentTitle={taskToEdit?.title ?? ""}
        currentDescription={taskToEdit?.description ?? null}
        currentDueDate={taskToEdit?.dueDate ?? null}
        onSave={saveEdit}
        onCancel={cancelEdit}
      />
    </main>
  );
}