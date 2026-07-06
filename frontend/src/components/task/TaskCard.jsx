import { Pencil, Trash2, Calendar } from "lucide-react";

// Priority badge colors
const priorityStyles = {
  High: "bg-red-50 text-red-600 border-red-200",
  Medium: "bg-amber-50 text-amber-600 border-amber-200",
  Low: "bg-green-50 text-green-600 border-green-200",
};

// Status badge colors
const statusStyles = {
  Pending: "bg-slate-100 text-slate-600",
  "In Progress": "bg-blue-50 text-blue-600",
  Completed: "bg-emerald-50 text-emerald-600",
};

function TaskCard({ task, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 hover:shadow-lg hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300 group flex flex-col">
      {/* Header: Priority & Status */}
      <div className="flex items-center justify-between mb-4">
        <span
          className={`px-3 py-1 rounded-lg text-xs font-semibold border ${priorityStyles[task.priority]}`}
        >
          {task.priority}
        </span>
        <span
          className={`px-3 py-1 rounded-lg text-xs font-semibold ${statusStyles[task.status]}`}
        >
          {task.status}
        </span>
      </div>

      {/* Title & Description */}
      <h3 className="text-base font-bold text-slate-800 mb-2 leading-snug">
        {task.title}
      </h3>
      <p className="text-sm text-slate-500 leading-relaxed mb-4 line-clamp-2 flex-1">
        {task.description}
      </p>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-medium text-slate-500">Progress</span>
          <span className="text-xs font-bold text-slate-700">
            {task.progress}%
          </span>
        </div>
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500"
            style={{ width: `${task.progress}%` }}
          />
        </div>
      </div>

      {/* Assigned Member & Due Date */}
      <div className="flex items-center justify-between mb-4 pt-3 border-t border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center text-white text-xs font-bold">
            {task.assignedTo.avatar}
          </div>
          <span className="text-sm text-slate-600 font-medium">
            {task.assignedTo.name}
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-slate-400">
          <Calendar size={14} />
          <span className="text-xs font-medium">
            {new Date(task.dueDate).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => onEdit(task)}
          className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors"
        >
          <Pencil size={14} />
          Edit
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-medium text-red-500 bg-red-50 hover:bg-red-100 transition-colors"
        >
          <Trash2 size={14} />
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
