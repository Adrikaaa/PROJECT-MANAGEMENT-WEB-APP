import { useState, useEffect } from "react";
import Layout from "../components/layout/Layout";
import { useAuth } from "../context/AuthContext";
import projectService from "../services/projectService";
import taskService from "../services/taskService";
import noteService from "../services/noteService";
import {
  FolderOpen, Plus, Trash2, Edit2, Users, X, PlusCircle,
  Loader2, Shield, UserCheck, CheckSquare, FileText,
  ChevronDown, ChevronUp, Circle, Play, CheckCircle, StickyNote,
} from "lucide-react";

// ─── Inline Quick-Add Task Modal ───────────────────────────────────────────
function QuickTaskModal({ projectId, members, onClose, onSaved }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [status, setStatus] = useState("Pending");
  const [assignedTo, setAssignedTo] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [saving, setSaving] = useState(false);

  const mapStatus = (s) => {
    if (s === "In Progress") return "in_progress";
    if (s === "Completed") return "done";
    return "todo";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await taskService.createTask(projectId, {
        title, description, priority, status: mapStatus(status),
        dueDate: dueDate || new Date().toISOString(), assignedTo: assignedTo || undefined,
      });
      onSaved();
      onClose();
    } catch (err) {
      alert(err.message || "Failed to create task");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-[200] p-4">
      <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl animate-fade-in">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-slate-800">Add Task</h2>
          <button onClick={onClose} className="p-1 rounded-full text-slate-400 hover:bg-slate-100 cursor-pointer border-none bg-transparent"><X size={18} /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Title *</label>
            <input required value={title} onChange={e => setTitle(e.target.value)} placeholder="Task title..." className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Description</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Task details..." rows={2} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Priority</label>
              <select value={priority} onChange={e => setPriority(e.target.value)} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none">
                <option>High</option><option>Medium</option><option>Low</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Status</label>
              <select value={status} onChange={e => setStatus(e.target.value)} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none">
                <option>Pending</option><option>In Progress</option><option>Completed</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Due Date</label>
              <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Assign To</label>
              <select value={assignedTo} onChange={e => setAssignedTo(e.target.value)} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none">
                <option value="">Unassigned</option>
                {members.map(m => <option key={m.user?._id} value={m.user?._id}>{m.user?.fullName || m.user?.username}</option>)}
              </select>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2.5 border border-slate-200 text-slate-500 font-semibold rounded-xl text-sm cursor-pointer bg-transparent">Cancel</button>
            <button type="submit" disabled={saving} className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-sm border-none cursor-pointer flex items-center justify-center">
              {saving ? <Loader2 size={16} className="animate-spin" /> : "Save Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── Inline Quick-Add Note Modal ───────────────────────────────────────────
function QuickNoteModal({ projectId, onClose, onSaved }) {
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    setSaving(true);
    try {
      await noteService.createNote(projectId, content.trim());
      onSaved();
      onClose();
    } catch (err) {
      alert(err.message || "Failed to create note");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-[200] p-4">
      <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl animate-fade-in">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-slate-800">Add Note</h2>
          <button onClick={onClose} className="p-1 rounded-full text-slate-400 hover:bg-slate-100 cursor-pointer border-none bg-transparent"><X size={18} /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Note Content *</label>
            <textarea required value={content} onChange={e => setContent(e.target.value)} placeholder="Write your note, meeting summary, or decision here..." rows={5} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition resize-none" />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2.5 border border-slate-200 text-slate-500 font-semibold rounded-xl text-sm cursor-pointer bg-transparent">Cancel</button>
            <button type="submit" disabled={saving} className="flex-1 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-xl text-sm border-none cursor-pointer flex items-center justify-center">
              {saving ? <Loader2 size={16} className="animate-spin" /> : "Save Note"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── Main Projects Page ─────────────────────────────────────────────────────
function Projects() {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [projName, setProjName] = useState("");
  const [projDesc, setProjDesc] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  const [selectedProject, setSelectedProject] = useState(null);
  const [members, setMembers] = useState([]);
  const [memberEmail, setMemberEmail] = useState("");
  const [memberRole, setMemberRole] = useState("member");
  const [loadingMembers, setLoadingMembers] = useState(false);

  const [expandedProjects, setExpandedProjects] = useState(new Set());

  // Quick-add modal state
  const [quickTaskProj, setQuickTaskProj] = useState(null);   // { projId, members }
  const [quickNoteProj, setQuickNoteProj] = useState(null);   // projId string

  useEffect(() => { fetchProjects(); }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const data = await projectService.getProjects();
      const enriched = await Promise.all(
        data.map(async (p) => {
          const projId = p.project._id;
          let tasks = [], notes = [], projMembers = [];
          try { tasks = await taskService.getTasks(projId); } catch (e) {}
          try { notes = await noteService.getNotes(projId); } catch (e) {}
          try { projMembers = await projectService.getMembers(projId); } catch (e) {}
          return { ...p, tasks, notes, projMembers };
        })
      );
      setProjects(enriched);
    } catch (err) {
      setError("Failed to load projects. Please ensure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!projName.trim()) return;
    try {
      setSubmitting(true);
      if (editingProject) {
        await projectService.updateProject(editingProject._id, projName, projDesc);
      } else {
        await projectService.createProject(projName, projDesc);
      }
      setProjName(""); setProjDesc(""); setIsCreateOpen(false); setEditingProject(null);
      await fetchProjects();
    } catch (err) {
      setError(err.message || "Failed to save project");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteProject = async (projectId) => {
    if (!window.confirm("Delete this project and all its tasks and notes?")) return;
    try {
      await projectService.deleteProject(projectId);
      await fetchProjects();
    } catch (err) { alert(err.message || "Failed to delete project"); }
  };

  const handleOpenEdit = (proj) => {
    setEditingProject(proj); setProjName(proj.name); setProjDesc(proj.description || ""); setIsCreateOpen(true);
  };

  const handleOpenMembers = async (proj) => {
    setSelectedProject(proj); setMembers([]); setLoadingMembers(true);
    try {
      const data = await projectService.getMembers(proj._id);
      setMembers(data);
    } catch (err) {} finally { setLoadingMembers(false); }
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    if (!memberEmail.trim()) return;
    try {
      setLoadingMembers(true);
      await projectService.addMember(selectedProject._id, memberEmail.trim(), memberRole);
      setMemberEmail("");
      const data = await projectService.getMembers(selectedProject._id);
      setMembers(data);
      await fetchProjects();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to add member. Check if email is valid and registered.");
    } finally { setLoadingMembers(false); }
  };

  const handleDeleteMember = async (targetUser) => {
    if (!window.confirm(`Remove ${targetUser.fullName || targetUser.username}?`)) return;
    try {
      setLoadingMembers(true);
      await projectService.deleteMember(selectedProject._id, targetUser._id);
      const data = await projectService.getMembers(selectedProject._id);
      setMembers(data);
      await fetchProjects();
    } catch (err) { alert(err.message || "Failed to remove member"); }
    finally { setLoadingMembers(false); }
  };

  const toggleExpand = (projId) => {
    setExpandedProjects(prev => {
      const next = new Set(prev);
      next.has(projId) ? next.delete(projId) : next.add(projId);
      return next;
    });
  };

  const getStatusIcon = (status) => {
    if (status === "done") return <CheckCircle size={13} className="text-emerald-500 shrink-0" />;
    if (status === "in_progress") return <Play size={13} className="text-blue-500 shrink-0" />;
    return <Circle size={13} className="text-slate-300 shrink-0" />;
  };

  return (
    <Layout>
      {/* Quick-add modals */}
      {quickTaskProj && (
        <QuickTaskModal
          projectId={quickTaskProj.projId}
          members={quickTaskProj.members}
          onClose={() => setQuickTaskProj(null)}
          onSaved={fetchProjects}
        />
      )}
      {quickNoteProj && (
        <QuickNoteModal
          projectId={quickNoteProj}
          onClose={() => setQuickNoteProj(null)}
          onSaved={fetchProjects}
        />
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Projects</h1>
          <p className="text-sm text-slate-500 mt-1">Create, view and manage collaborative team projects.</p>
        </div>
        <button
          onClick={() => { setEditingProject(null); setProjName(""); setProjDesc(""); setIsCreateOpen(true); }}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-xl flex items-center gap-2 text-sm shadow-sm border-none cursor-pointer"
        >
          <Plus size={16} /> New Project
        </button>
      </div>

      {error && <div className="bg-red-50 text-red-600 border border-red-100 p-4 rounded-xl text-sm font-medium mb-6">{error}</div>}

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 size={36} className="text-blue-500 animate-spin" /></div>
      ) : projects.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 shadow-sm">
          <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4"><FolderOpen size={28} className="text-slate-400" /></div>
          <p className="text-slate-500 font-medium">No projects found</p>
          <p className="text-sm text-slate-400 mt-1">Get started by creating your first project.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {projects.map((p) => {
            const proj = p.project;
            const role = p.role;
            const isAdmin = role === "admin" || role === "project_admin";
            const isExpanded = expandedProjects.has(proj._id);

            return (
              <div key={proj._id} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md transition">
                {/* Card Header */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full uppercase bg-blue-50 text-blue-600">{role}</span>
                  <span className="text-xs text-slate-400">{new Date(proj.createdAt).toLocaleDateString()}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-1">{proj.name}</h3>
                <p className="text-sm text-slate-500 mb-5">{proj.description || "No description provided."}</p>

                {/* Info row */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-4">
                    <button onClick={() => handleOpenMembers(proj)} className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold hover:text-blue-600 bg-transparent border-none cursor-pointer">
                      <Users size={13} className="text-blue-500" /> {proj.members || 1} Members
                    </button>
                    <span className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold">
                      <CheckSquare size={13} className="text-emerald-500" /> {p.tasks?.length || 0} Tasks
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold">
                      <StickyNote size={13} className="text-amber-500" /> {p.notes?.length || 0} Notes
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleExpand(proj._id)}
                      className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 bg-transparent border-none cursor-pointer font-bold px-2 py-1 hover:bg-blue-50 rounded-lg transition"
                    >
                      {isExpanded ? <><ChevronUp size={13} /> Hide</> : <><ChevronDown size={13} /> Details</>}
                    </button>
                    {isAdmin && (
                      <>
                        <button onClick={() => handleOpenEdit(proj)} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition border-none cursor-pointer bg-transparent" title="Edit"><Edit2 size={13} /></button>
                        <button onClick={() => handleDeleteProject(proj._id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-slate-50 rounded-lg transition border-none cursor-pointer bg-transparent" title="Delete"><Trash2 size={13} /></button>
                      </>
                    )}
                  </div>
                </div>

                {/* ── Expanded detail section ── */}
                {isExpanded && (
                  <div className="mt-5 pt-5 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-5 animate-fade-in">

                    {/* Tasks column */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                          <CheckSquare size={12} /> Tasks
                        </h4>
                        {isAdmin && (
                          <button
                            onClick={() => setQuickTaskProj({ projId: proj._id, members: p.projMembers || [] })}
                            className="flex items-center gap-1 text-xs text-emerald-600 font-bold bg-emerald-50 hover:bg-emerald-100 px-2.5 py-1 rounded-lg border-none cursor-pointer transition"
                          >
                            <Plus size={12} /> Add Task
                          </button>
                        )}
                      </div>

                      {p.tasks && p.tasks.length > 0 ? (
                        <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                          {p.tasks.map((task) => (
                            <div key={task._id} className="flex items-center justify-between p-2.5 bg-slate-50 border border-slate-100 rounded-xl gap-2">
                              <div className="flex items-center gap-2 min-w-0">
                                {getStatusIcon(task.status)}
                                <span className={`text-xs font-medium truncate ${task.status === "done" ? "line-through text-slate-400" : "text-slate-700"}`}>
                                  {task.title}
                                </span>
                              </div>
                              <span className="text-[10px] font-semibold text-slate-500 bg-white border border-slate-200 px-2 py-0.5 rounded-md whitespace-nowrap shrink-0">
                                {task.assignedTo?.fullName || task.assignedTo?.username || "Unassigned"}
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center py-6 bg-slate-50 border border-dashed border-slate-200 rounded-2xl text-center">
                          <CheckSquare size={20} className="text-slate-300 mb-2" />
                          <p className="text-xs text-slate-400">No tasks yet</p>
                          {isAdmin && <p className="text-[11px] text-blue-500 mt-1 font-medium">Click "+ Add Task" to create one</p>}
                        </div>
                      )}
                    </div>

                    {/* Notes column */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                          <FileText size={12} /> Notes
                        </h4>
                        {isAdmin && (
                          <button
                            onClick={() => setQuickNoteProj(proj._id)}
                            className="flex items-center gap-1 text-xs text-amber-600 font-bold bg-amber-50 hover:bg-amber-100 px-2.5 py-1 rounded-lg border-none cursor-pointer transition"
                          >
                            <Plus size={12} /> Add Note
                          </button>
                        )}
                      </div>

                      {p.notes && p.notes.length > 0 ? (
                        <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                          {p.notes.map((note) => (
                            <div key={note._id} className="p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
                              <p className="text-xs text-slate-700 leading-relaxed line-clamp-3">{note.content}</p>
                              <div className="flex items-center justify-between mt-1.5">
                                <span className="text-[10px] text-slate-400">By {note.createdBy?.fullName || note.createdBy?.username || "Admin"}</span>
                                <span className="text-[10px] text-slate-400">{new Date(note.createdAt).toLocaleDateString()}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center py-6 bg-slate-50 border border-dashed border-slate-200 rounded-2xl text-center">
                          <StickyNote size={20} className="text-slate-300 mb-2" />
                          <p className="text-xs text-slate-400">No notes yet</p>
                          {isAdmin && <p className="text-[11px] text-amber-500 mt-1 font-medium">Click "+ Add Note" to post one</p>}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* CREATE / EDIT MODAL */}
      {isCreateOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-xl animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-800">{editingProject ? "Edit Project" : "Create Project"}</h2>
              <button onClick={() => setIsCreateOpen(false)} className="p-1 rounded-full text-slate-400 hover:bg-slate-100 cursor-pointer border-none bg-transparent"><X size={20} /></button>
            </div>
            <form onSubmit={handleCreateProject} className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Project Name</label>
                <input type="text" required value={projName} onChange={e => setProjName(e.target.value)} placeholder="e.g. Website Redesign" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Description</label>
                <textarea value={projDesc} onChange={e => setProjDesc(e.target.value)} placeholder="Describe your project goals..." rows="3" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition resize-none" />
              </div>
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setIsCreateOpen(false)} className="flex-1 py-2.5 border border-slate-200 text-slate-500 font-semibold rounded-xl text-sm cursor-pointer bg-transparent">Cancel</button>
                <button type="submit" disabled={submitting} className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-sm border-none cursor-pointer flex items-center justify-center">
                  {submitting ? <Loader2 size={18} className="animate-spin" /> : "Save Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MEMBERS PANEL */}
      {selectedProject && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-end z-50">
          <div className="bg-white w-full max-w-md h-full shadow-2xl p-6 flex flex-col overflow-y-auto animate-fade-in">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
              <div>
                <h3 className="font-bold text-lg text-slate-800">Manage Team</h3>
                <p className="text-xs text-slate-400 mt-0.5">{selectedProject.name}</p>
              </div>
              <button onClick={() => setSelectedProject(null)} className="p-1 rounded-full text-slate-400 hover:bg-slate-100 cursor-pointer border-none bg-transparent"><X size={20} /></button>
            </div>

            <form onSubmit={handleAddMember} className="space-y-3 mb-6 bg-slate-50 p-4 rounded-2xl">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Invite Member</h4>
              <input type="email" required value={memberEmail} onChange={e => setMemberEmail(e.target.value)} placeholder="Enter email address" className="w-full px-4 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-blue-500 bg-white" />
              <div className="flex gap-2">
                <select value={memberRole} onChange={e => setMemberRole(e.target.value)} className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-xs bg-white focus:outline-none">
                  <option value="member">Member</option>
                  <option value="project_admin">Project Admin</option>
                  <option value="admin">Admin</option>
                </select>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-semibold hover:bg-blue-700 border-none cursor-pointer flex items-center gap-1">
                  <PlusCircle size={14} /> Add
                </button>
              </div>
            </form>

            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Current Members</h4>
            {loadingMembers ? (
              <div className="flex justify-center py-6"><Loader2 className="animate-spin text-blue-600" size={24} /></div>
            ) : members.length === 0 ? (
              <p className="text-xs text-slate-400 italic">No members found.</p>
            ) : (
              <div className="space-y-3">
                {members.map((m) => (
                  <div key={m.user?._id} className="flex items-center justify-between p-3 border border-slate-100 rounded-xl hover:bg-slate-50">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center text-xs font-bold">
                        {m.user?.fullName ? m.user.fullName.split(" ").map(n => n[0]).join("").toUpperCase() : m.user?.username?.slice(0, 2).toUpperCase() || "?"}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-800">{m.user?.fullName || m.user?.username}</p>
                        <p className="text-[10px] text-slate-400">@{m.user?.username}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full flex items-center gap-0.5">
                        {m.role === "admin" ? <Shield size={10} className="text-blue-500" /> : <UserCheck size={10} className="text-slate-500" />} {m.role}
                      </span>
                      {m.user?._id !== user?._id && (
                        <button onClick={() => handleDeleteMember(m.user)} className="text-slate-400 hover:text-red-500 p-1 bg-transparent border-none cursor-pointer"><X size={14} /></button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </Layout>
  );
}

export default Projects;
