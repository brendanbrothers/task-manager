import { useState, useEffect } from "react";

interface EditTaskModalProps {
  isOpen: boolean;
  currentTitle: string;
  currentDescription?: string | null;
  currentDueDate?: string | null;
  onSave: (data: { title: string; description?: string | null; dueDate?: string | null }) => void;
  onCancel: () => void;
}

export default function EditTaskModal({
  isOpen,
  currentTitle,
  currentDescription,
  currentDueDate,
  onSave,
  onCancel,
}: EditTaskModalProps) {
  const [title, setTitle] = useState(currentTitle);
  const [description, setDescription] = useState(currentDescription || "");
  const [dueDate, setDueDate] = useState(
    currentDueDate ? new Date(currentDueDate).toISOString().split("T")[0] : ""
  );

  // Update local state when a different task is being edited
  useEffect(() => {
    setTitle(currentTitle);
    setDescription(currentDescription || "");
    setDueDate(
      currentDueDate ? new Date(currentDueDate).toISOString().split("T")[0] : ""
    );
  }, [currentTitle, currentDescription, currentDueDate]);

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!title.trim()) return;
    onSave({
      title,
      description: description.trim() || null,
      dueDate: dueDate || null,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black opacity-50"
        onClick={onCancel}
      />

      <div className="relative bg-white rounded-lg shadow-lg p-6 max-w-sm w-full mx-4">
        <h2 className="text-lg font-semibold mb-4">Edit Task</h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border rounded"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 border rounded"
              rows={3}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Due Date</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full px-3 py-2 border rounded"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onCancel}
            className="px-4 py-2 border rounded hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}