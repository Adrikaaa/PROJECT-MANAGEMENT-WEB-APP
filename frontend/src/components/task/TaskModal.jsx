import { useState, useEffect } from "react";
import { X, Plus, Trash2, Loader2, CheckSquare, Square } from "lucide-react";
import taskService from "../../services/taskService";

function TaskModal({ task, isOpen, onClose, onSave, members = [], projectId }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "Pending",
    dueDate: "",
    assignedTo: "",
  });

  const [subtasks, setSubtasks] = useState([]);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState("");
  const [loadingSubtasks, setLoadingSubtasks] = useState(false);

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description || "",
        priority: task.priority || "Medium",
        status: task.status || "Pending",
        dueDate: task.dueDate ? task.dueDate.split("T")[0] : "",
        assignedTo: task.assignedTo?._id || "",
      });
      if (projectId) {
        loadTaskDetails();
      }
    } else {
      setFormData({
        title: "",
        description: "",
        priority: "Medium",
        status: "Pending",
        dueDate: "",
        assignedTo: "",
      });
      setSubtasks([]);
    }
  }, [task, projectId]);

  const loadTaskDetails = async () => {
    try {
      setLoadingSubtasks(true);
      const data = await taskService.getTaskById(projectId, task.id);
      setSubtasks(data.subtasks || []);
    } catch (e) {
      console.error("Failed to load task subtasks", e);
    } finally {
      setLoadingSubtasks(false);
    }
  };

  const handleAddSubtask = async (e) => {
    e.preventDefault();
    if (!newSubtaskTitle.trim() || !task || !projectId) return;
    try {
      await taskService.createSubtask(projectId, task.id, newSubtaskTitle.trim());
      setNewSubtaskTitle("");
      await loadTaskDetails();
    } catch (err) {
      alert("Failed to create subtask");
    }
  };

  const handleToggleSubtask = async (sub) => {
    try {
      await taskService.updateSubtask(projectId, sub._id, {
        isCompleted: !sub.isCompleted,
      });
      await loadTaskDetails();
    } catch (err) {
      alert("Failed to update subtask");
    }
  };

  const handleDeleteSubtask = async (subId) => {
    try {
      await taskService.deleteSubtask(projectId, subId);
      await loadTaskDetails();
    } catch (err) {
      alert("Failed to delete subtask");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-auto overflow-hidden animate-fade-in max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-white shrink-0">
          <h2 className="text-lg font-bold text-slate-800">
            {task ? "Edit Task Details" : "Add New Task"}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors border-none bg-transparent cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Scrollable Container */}
        <div className="overflow-y-auto flex-1 p-6 space-y-6">
          <form onSubmit={handleSubmit} id="task-form" className="space-y-4">
            {/* Title */}
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Title
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter task title"
                required
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-750 focus:outline-none focus:border-blue-500 focus:bg-white transition"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter task description..."
                rows={3}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-750 focus:outline-none focus:border-blue-500 focus:bg-white transition resize-none"
              />
            </div>

            {/* Priority & Status Row */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Priority
                </label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-750 focus:outline-none"
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-750 focus:outline-none"
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>

            {/* Due Date & Assigned Member Row */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Due Date
                </label>
                <input
                  type="date"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-750 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Assigned Member
                </label>
                <select
                  name="assignedTo"
                  value={formData.assignedTo}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-750 focus:outline-none"
                >
                  <option value="">Unassigned</option>
                  {members.map((m) => (
                    <option key={m.user?._id} value={m.user?._id}>
                      {m.user?.fullName || m.user?.username}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </form>

          {/* Subtasks Checklist Section (Only visible for existing tasks) */}
          {task && (
            <div className="border-t border-slate-100 pt-6">
              <h3 className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                Subtasks Checklist
              </h3>

              {/* Subtasks Checklist */}
              {loadingSubtasks ? (
                <div className="flex items-center gap-2 text-slate-400 text-xs py-2">
                  <Loader2 size={14} className="animate-spin" /> Loading subtasks...
                </div>
              ) : subtasks.length === 0 ? (
                <p className="text-xs text-slate-400 italic mb-4">No subtasks created yet.</p>
              ) : (
                <div className="space-y-2 mb-4">
                  {subtasks.map((sub) => (
                    <div
                      key={sub._id}
                      className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-100"
                    >
                      <button
                        type="button"
                        onClick={() => handleToggleSubtask(sub)}
                        className="flex items-center gap-2 text-left bg-transparent border-none cursor-pointer p-0"
                      >
                        {sub.isCompleted ? (
                          <CheckSquare size={16} className="text-blue-600 shrink-0" />
                        ) : (
                          <Square size={16} className="text-slate-400 shrink-0" />
                        )}
                        <span
                          className={`text-xs font-medium text-slate-700 ${
                            sub.isCompleted ? "line-through text-slate-400" : ""
                          }`}
                        >
                          {sub.title}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteSubtask(sub._id)}
                        className="p-1 text-slate-400 hover:text-red-500 bg-transparent border-none cursor-pointer"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Add Subtask Input */}
              <form onSubmit={handleAddSubtask} className="flex gap-2">
                <input
                  type="text"
                  value={newSubtaskTitle}
                  onChange={(e) => setNewSubtaskTitle(e.target.value)}
                  placeholder="Add a subtask item..."
                  className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white"
                />
                <button
                  type="submit"
                  className="px-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold border-none cursor-pointer flex items-center justify-center"
                >
                  <Plus size={14} /> Add
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors border-none cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="task-form"
            className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-cyan-400 shadow-md shadow-blue-500/25 hover:shadow-lg hover:shadow-blue-500/30 transition-all border-none cursor-pointer"
          >
            {task ? "Save Changes" : "Create Task"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskModal;
