import { useState, useEffect } from "react";
import Layout from "../components/layout/Layout";
import { useAuth } from "../context/AuthContext";
import projectService from "../services/projectService";
import taskService from "../services/taskService";
import noteService from "../services/noteService";
import { Link } from "react-router-dom";
import {
  FolderOpen,
  CheckSquare,
  FileText,
  Users,
  Plus,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  CircleDot,
  Loader2,
} from "lucide-react";

function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    projects: 0,
    tasks: 0,
    notes: 0,
    members: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      const projects = await projectService.getProjects();
      let totalTasks = 0;
      let totalNotes = 0;
      let totalMembers = new Set();

      // Gather aggregate stats
      for (const p of projects) {
        const projId = p.project._id;
        try {
          const tasks = await taskService.getTasks(projId);
          totalTasks += tasks.length;
        } catch (e) {
          console.error(e);
        }

        try {
          const notes = await noteService.getNotes(projId);
          totalNotes += notes.length;
        } catch (e) {
          console.error(e);
        }

        try {
          const members = await projectService.getMembers(projId);
          members.forEach((m) => {
            if (m.user?._id) totalMembers.add(m.user._id);
          });
        } catch (e) {
          console.error(e);
        }
      }

      setStats({
        projects: projects.length,
        tasks: totalTasks,
        notes: totalNotes,
        members: totalMembers.size || 1, // Include self
      });
    } catch (err) {
      console.error("Failed to load dashboard metrics", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <p className="text-sm text-blue-600 font-semibold uppercase tracking-wide">
            Welcome back, {user?.fullName || user?.username}
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-800 mt-0.5">
            Project Camp dashboard
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/projects"
            className="bg-[#1a68f0] hover:bg-blue-700 text-white font-medium px-4 py-2.5 rounded-xl flex items-center gap-2 text-sm shadow-sm transition no-underline border-none cursor-pointer"
          >
            <Plus size={16} /> New project
          </Link>
        </div>
      </header>

      {/* Hero Banner */}

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 size={36} className="text-blue-500 animate-spin" />
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 animate-fade-in">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow transition">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2.5 bg-blue-50 text-[#1a68f0] rounded-xl text-lg w-10 h-10 flex items-center justify-center">
                  <FolderOpen size={20} />
                </div>
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  +12%
                </span>
              </div>
              <div className="text-3xl font-bold text-slate-900">
                {stats.projects}
              </div>
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">
                Active projects
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow transition">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2.5 bg-blue-50 text-[#1a68f0] rounded-xl text-lg w-10 h-10 flex items-center justify-center">
                  <CheckSquare size={20} />
                </div>
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  Active
                </span>
              </div>
              <div className="text-3xl font-bold text-slate-900">
                {stats.tasks}
              </div>
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">
                Tracked tasks
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow transition">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2.5 bg-blue-50 text-[#1a68f0] rounded-xl text-lg w-10 h-10 flex items-center justify-center">
                  <FileText size={20} />
                </div>
                <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full font-mono">
                  MERN
                </span>
              </div>
              <div className="text-3xl font-bold text-slate-900">
                {stats.notes}
              </div>
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">
                Project notes
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow transition">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2.5 bg-blue-50 text-[#1a68f0] rounded-xl text-lg w-10 h-10 flex items-center justify-center">
                  <Users size={20} />
                </div>
                <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                  Online
                </span>
              </div>
              <div className="text-3xl font-bold text-slate-900">
                {stats.members}
              </div>
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">
                Team members
              </p>
            </div>
          </section>

          {/* Quick Info Sections */}

          {/* Secure Routing & MERN badging */}
        </>
      )}
    </Layout>
  );
}

export default Dashboard;
