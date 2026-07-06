import { useState, useEffect } from "react";
import Layout from "../../components/layout/Layout";
import TaskStats from "../../components/task/TaskStats";
import TaskFilters from "../../components/task/TaskFilters";
import TaskCard from "../../components/task/TaskCard";
import TaskModal from "../../components/task/TaskModal";
import AddTaskButton from "../../components/task/AddTaskButton";
import projectService from "../../services/projectService";
import taskService from "../../services/taskService";
import { Loader2, FolderOpen, StickyNote, Plus, Trash2, Edit2 } from "lucide-react";
import noteService from "../../services/noteService";

function Tasks() {
  const [projects, setProjects] = useState([]);
  const [selectedProj, setSelectedProj] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Notes state
  const [notes, setNotes] = useState([]);
  const [notesLoading, setNotesLoading] = useState(false);
  const [notesError, setNotesError] = useState("");

  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      const projData = await projectService.getProjects();
      setProjects(projData);
      if (projData.length > 0) {
        const initialProj = projData[0];
        setSelectedProj(initialProj);
        await Promise.all([
          fetchTasks(initialProj.project._id),
          fetchMembers(initialProj.project._id),
          fetchNotes(initialProj.project._id),
        ]);
      } else {
        setLoading(false);
      }
    } catch (err) {
      setError("Failed to load initial data. Check if backend is running.");
      setLoading(false);
    }
  };

  const fetchTasks = async (projectId) => {
    try {
      const data = await taskService.getTasks(projectId);
      const mapped = data.map(mapBackendTaskToFrontend);
      setTasks(mapped);
    } catch (err) {
      console.error("Failed to fetch tasks", err);
    }
  };

  const fetchMembers = async (projectId) => {
    try {
      const data = await projectService.getMembers(projectId);
      setMembers(data);
    } catch (err) {
      console.error("Failed to fetch members", err);
    }
  };

  const fetchNotes = async (projectId) => {
    try {
      setNotesLoading(true);
      setNotesError("");
      const data = await noteService.getNotes(projectId);
      setNotes(data || []);
    } catch (err) {
      console.error("Failed to fetch notes", err);
      setNotesError("Failed to load notes");
    } finally {
      setNotesLoading(false);
    }
  };

  const handleCreateNote = async () => {
    if (!selectedProj) return alert("Select a project first");
    const content = window.prompt("Enter note content:");
    if (!content) return;
    try {
      await noteService.createNote(selectedProj.project._id, content);
      await fetchNotes(selectedProj.project._id);
    } catch (err) {
      alert(err.message || "Failed to create note");
    }
  };

  const handleEditNote = async (note) => {
    const content = window.prompt("Edit note:", note.content);
    if (content == null) return;
    try {
      await noteService.updateNote(selectedProj.project._id, note._id, content);
      await fetchNotes(selectedProj.project._id);
    } catch (err) {
      alert(err.message || "Failed to update note");
    }
  };

  const handleDeleteNote = async (noteId) => {
    if (!window.confirm("Delete this note?")) return;
    try {
      await noteService.deleteNote(selectedProj.project._id, noteId);
      await fetchNotes(selectedProj.project._id);
    } catch (err) {
      alert(err.message || "Failed to delete note");
    }
  };

  const mapBackendTaskToFrontend = (t) => {
    let status = "Pending";
    if (t.status === "in_progress") status = "In Progress";
    else if (t.status === "done") status = "Completed";

    return {
      id: t._id,
      title: t.title,
      description: t.description || "",
      priority: t.priority || "Medium",
      status: status,
      progress: t.progress || 0,
      dueDate: t.dueDate || new Date().toISOString(),
      assignedTo: {
        name: t.assignedTo?.fullName || t.assignedTo?.username || "Unassigned",
        avatar: t.assignedTo?.fullName
          ? t.assignedTo.fullName
              .split(" ")
              .map((n) => n[0])
              .join("")
              .toUpperCase()
          : t.assignedTo?.username?.slice(0, 2).toUpperCase() || "UA",
        _id: t.assignedTo?._id || "",
      },
    };
  };

  const mapFrontendTaskToBackend = (formData) => {
    let status = "todo";
    if (formData.status === "In Progress") status = "in_progress";
    else if (formData.status === "Completed") status = "done";

    let progress = 0;
    if (formData.status === "Completed") progress = 100;
    else if (formData.status === "In Progress") progress = 50;

    return {
      title: formData.title,
      description: formData.description,
      priority: formData.priority,
      status: status,
      dueDate: formData.dueDate || new Date().toISOString(),
      assignedTo: formData.assignedTo || undefined,
      progress: progress,
    };
  };

  const handleProjectChange = async (e) => {
    const projId = e.target.value;
    const found = projects.find((p) => p.project._id === projId);
    if (found) {
      setSelectedProj(found);
      setLoading(true);
      await Promise.all([
        fetchTasks(projId),
        fetchMembers(projId),
        fetchNotes(projId),
      ]);
      setLoading(false);
    }
  };

  const handleAddTask = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleDelete = async (taskId) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await taskService.deleteTask(selectedProj.project._id, taskId);
      await fetchTasks(selectedProj.project._id);
    } catch (err) {
      alert(err.message || "Failed to delete task");
    }
  };

  const handleSave = async (formData) => {
    try {
      const backendData = mapFrontendTaskToBackend(formData);
      if (editingTask) {
        await taskService.updateTask(selectedProj.project._id, editingTask.id, backendData);
      } else {
        await taskService.createTask(selectedProj.project._id, backendData);
      }
      await fetchTasks(selectedProj.project._id);
      setIsModalOpen(false);
      setEditingTask(null);
    } catch (err) {
      alert(err.message || "Failed to save task");
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  // Filter tasks by status and search query
  const filteredTasks = tasks.filter((task) => {
    const matchesFilter = activeFilter === "All" || task.status === activeFilter;
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <Layout>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Task Management</h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage and track project tasks efficiently.
          </p>
        </div>

        {/* Project Selector & Add Task */}
        {projects.length > 0 && (
          <div className="flex items-center gap-3">
            <select
              value={selectedProj?.project?._id || ""}
              onChange={handleProjectChange}
              className="px-4 py-2.5 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer"
            >
              {projects.map((p) => (
                <option key={p.project._id} value={p.project._id}>
                  {p.project.name}
                </option>
              ))}
            </select>

            {/* Show Add Task button if user has correct permissions (Admin or Project Admin) */}
            {(selectedProj?.role === "admin" ||
              selectedProj?.role === "project_admin") && (
              <AddTaskButton onClick={handleAddTask} />
            )}
          </div>
        )}
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 border border-red-100 p-4 rounded-xl text-sm font-medium mb-6">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 size={36} className="text-blue-500 animate-spin" />
        </div>
      ) : !selectedProj ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 shadow-sm">
          <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FolderOpen size={28} className="text-slate-400" />
          </div>
          <p className="text-slate-500 font-medium">No projects available</p>
          <p className="text-sm text-slate-400 mt-1">
            Please create a project first before managing tasks.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Tasks List (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            {/* Stats Cards */}
            <TaskStats tasks={tasks} />

            {/* Filters */}
            <TaskFilters
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />

            {/* Task Cards Grid */}
            {filteredTasks.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white border border-slate-200 rounded-3xl shadow-sm">
                <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                    <polyline points="14,2 14,8 20,8" />
                  </svg>
                </div>
                <p className="text-slate-500 font-medium">No tasks found</p>
                <p className="text-sm text-slate-400 mt-1">
                  Try adjusting your search or filter criteria.
                </p>
              </div>
            )}
          </div>

          {/* Right Column: Project Notes (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-800">Project Notes</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Shared notes for the team.</p>
                </div>
                {selectedProj?.role === "admin" && (
                  <button
                    onClick={handleCreateNote}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-3 py-2 rounded-xl flex items-center gap-1.5 text-xs shadow-sm border-none cursor-pointer transition animate-fade-in"
                  >
                    <Plus size={14} /> New Note
                  </button>
                )}
              </div>

              {notesError && (
                <div className="bg-red-50 text-red-600 border border-red-100 p-3.5 rounded-xl text-xs font-medium mb-4">
                  {notesError}
                </div>
              )}

              {notesLoading ? (
                <div className="flex justify-center py-10">
                  <Loader2 size={24} className="text-blue-500 animate-spin" />
                </div>
              ) : notes.length === 0 ? (
                <div className="text-center py-10 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
                  <StickyNote size={24} className="text-slate-300 mx-auto mb-2" />
                  <p className="text-xs text-slate-400 font-medium">No notes available</p>
                  {selectedProj?.role === "admin" && (
                    <p className="text-[10px] text-slate-400 mt-0.5">Click "New Note" to add one.</p>
                  )}
                </div>
              ) : (
                <div className="space-y-4 max-h-[600px] overflow-y-auto pr-1">
                  {notes.map((note) => (
                    <div
                      key={note._id}
                      className="bg-slate-50 border border-slate-100 rounded-2xl p-4 shadow-sm hover:shadow transition flex flex-col justify-between"
                    >
                      <p className="text-slate-700 text-sm whitespace-pre-line leading-relaxed mb-4 font-sans">
                        {note.content}
                      </p>

                      <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-blue-100 text-blue-700 rounded-lg flex items-center justify-center text-[9px] font-bold">
                            {note.createdBy?.fullName
                              ? note.createdBy.fullName
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")
                                  .toUpperCase()
                              : note.createdBy?.username?.slice(0, 2).toUpperCase() || "?"}
                          </div>
                          <div>
                            <p className="text-[10px] font-bold text-slate-700 leading-none">
                              {note.createdBy?.fullName || note.createdBy?.username}
                            </p>
                            <p className="text-[8px] text-slate-400 mt-0.5">
                              {new Date(note.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>

                        {selectedProj?.role === "admin" && (
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => handleEditNote(note)}
                              className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition border-none cursor-pointer bg-transparent"
                              title="Edit Note"
                            >
                              <Edit2 size={12} />
                            </button>
                            <button
                              onClick={() => handleDeleteNote(note._id)}
                              className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-slate-100 rounded-lg transition border-none cursor-pointer bg-transparent"
                              title="Delete Note"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Task Modal */}
      {selectedProj && (
        <TaskModal
          task={editingTask}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSave={handleSave}
          members={members}
          projectId={selectedProj.project._id}
        />
      )}
    </Layout>
  );
}

export default Tasks;
