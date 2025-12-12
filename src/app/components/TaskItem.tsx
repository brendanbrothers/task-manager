interface TaskItemProps {
  title: string;
  completed: boolean;
  onToggle: () => void;
  onDelete: () => void;
  onEdit: () => void;
}

export default function TaskItem({
  title,
  completed,
  onToggle,
  onDelete,
  onEdit,
}: TaskItemProps) {
  return (
    <div className="flex items-center gap-3 p-3 border rounded group">
      <input
        type="checkbox"
        checked={completed}
        onChange={onToggle}
        className="w-4 h-4"
      />
      <span
        className={`flex-1 ${completed ? "line-through text-gray-400" : ""}`}
      >
        {title}
      </span>
      <button
        onClick={onEdit}
        className="text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity"
      >
        Edit
      </button>
      <button
        onClick={onDelete}
        className="text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
      >
        Delete
      </button>
    </div>
  );
}