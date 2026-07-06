import { useState, useEffect } from "react";
import Layout from "../components/layout/Layout";
import { useAuth } from "../context/AuthContext";
import projectService from "../services/projectService";
import noteService from "../services/noteService";
import {
  StickyNote,
  Plus,
  Trash2,
  Edit2,
  X,
  FileText,
  Loader2,
} from "lucide-react";

function Notes() {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [selectedProj, setSelectedProj] = useState(null);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Edit / Create note state
  const [noteContent, setNoteContent] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      const projData = await projectService.getProjects();
      setProjects(projData);
      if (projData.length > 0) {
        setSelectedProj(projData[0]);
        await fetchNotes(projData[0].project._id);
      } else {
        setLoading(false);
      }
    } catch (err) {
      setError("Failed to load projects. Ensure the backend is running.");
      setLoading(false);
    }
  };

  const fetchNotes = async (projectId) => {
    try {
      const data = await noteService.getNotes(projectId);
      setNotes(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleProjectChange = async (e) => {
    const projId = e.target.value;
    const found = projects.find((p) => p.project._id === projId);
    if (found) {
      setSelectedProj(found);
      setLoading(true);
      await fetchNotes(projId);
    }
  };

  const handleSaveNote = async (e) => {
    e.preventDefault();
    if (!noteContent.trim() || !selectedProj) return;
    try {
      setSaving(true);
      const projectId = selectedProj.project._id;
      if (editingNote) {
        await noteService.updateNote(projectId, editingNote._id, noteContent);
      } else {
        await noteService.createNote(projectId, noteContent);
      }
      setNoteContent("");
      setIsModalOpen(false);
      setEditingNote(null);
      await fetchNotes(projectId);
    } catch (err) {
      alert(err.message || "Failed to save note");
    } finally {
      setSaving(false);
    }
  };

  const handleOpenEdit = (note) => {
    setEditingNote(note);
    setNoteContent(note.content);
    setIsModalOpen(true);
  };

  const handleDeleteNote = async (noteId) => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;
    try {
      await noteService.deleteNote(selectedProj.project._id, noteId);
      await fetchNotes(selectedProj.project._id);
    } catch (err) {
      alert(err.message || "Failed to delete note");
    }
  };

  // Check if current user is admin of selected project
  const isAdmin = selectedProj?.role === "admin";

  return (
    <Layout>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 font-sans">Notes Hub</h1>
          <p className="text-sm text-slate-500 mt-1">
            Store decisions, meeting notes and project documentations.
          </p>
        </div>

        {/* Project Selector */}
        {projects.length > 0 && (
          <div className="flex items-center gap-3">
            <select
              value={selectedProj?.project?._id || ""}
              onChange={handleProjectChange}
              className="px-4 py-2.5 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            >
              {projects.map((p) => (
                <option key={p.project._id} value={p.project._id}>
                  {p.project.name}
                </option>
              ))}
            </select>

            {isAdmin && (
              <button
                onClick={() => {
                  setEditingNote(null);
                  setNoteContent("");
                  setIsModalOpen(true);
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 text-sm shadow-sm border-none cursor-pointer"
              >
                <Plus size={16} /> New Note
              </button>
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
            <StickyNote size={28} className="text-slate-400" />
          </div>
          <p className="text-slate-500 font-medium">No projects available</p>
          <p className="text-sm text-slate-400 mt-1">
            Please create a project first before managing notes.
          </p>
        </div>
      ) : notes.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 shadow-sm">
          <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FileText size={28} className="text-slate-400" />
          </div>
          <p className="text-slate-500 font-medium">No notes in this project</p>
          {isAdmin ? (
            <p className="text-sm text-slate-400 mt-1">
              Add key details by creating a new note.
            </p>
          ) : (
            <p className="text-sm text-slate-400 mt-1">
              Notes will appear here once the project admin posts them.
            </p>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
          {notes.map((note) => (
            <div
              key={note._id}
              className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <p className="text-slate-700 text-sm whitespace-pre-line leading-relaxed mb-6 font-sans">
                  {note.content}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center text-[10px] font-bold font-mono">
                    {note.createdBy?.fullName
                      ? note.createdBy.fullName
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .toUpperCase()
                      : note.createdBy?.username?.slice(0, 2).toUpperCase() || "?"}
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-800 leading-none">
                      {note.createdBy?.fullName || note.createdBy?.username}
                    </p>
                    <p className="text-[9px] text-slate-400 mt-0.5">
                      {new Date(note.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {isAdmin && (
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleOpenEdit(note)}
                      className="p-2 text-slate-400 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition border-none cursor-pointer bg-transparent"
                      title="Edit Note"
                    >
                      <Edit2 size={12} />
                    </button>
                    <button
                      onClick={() => handleDeleteNote(note._id)}
                      className="p-2 text-slate-400 hover:text-red-500 hover:bg-slate-50 rounded-lg transition border-none cursor-pointer bg-transparent"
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

      {/* --- CREATE / EDIT NOTE MODAL --- */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-xl animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-800">
                {editingNote ? "Edit Note" : "Create Note"}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:bg-slate-100 cursor-pointer border-none bg-transparent"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveNote} className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Note Content
                </label>
                <textarea
                  required
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  placeholder="Type your notes, meetings documentation, or decisions here..."
                  rows="6"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition resize-none"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-2.5 border border-slate-200 text-slate-500 font-semibold rounded-xl text-sm hover:bg-slate-50 transition border-solid cursor-pointer bg-transparent"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-sm transition border-none cursor-pointer flex items-center justify-center"
                >
                  {saving ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    "Save Note"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}

export default Notes;
