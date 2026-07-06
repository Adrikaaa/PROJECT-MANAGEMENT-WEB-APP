import { useState, useEffect } from "react";
import Layout from "../components/layout/Layout";
import { useAuth } from "../context/AuthContext";
import { User, UserCheck, Mail, Lock, Undo, CheckCircle } from "lucide-react";

function Profile() {
  const { user, updateProfile } = useAuth();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  useEffect(() => {
    if (user) {
      const parts = user.fullName ? user.fullName.trim().split(" ") : [];
      setFirstName(parts[0] || "");
      setLastName(parts.slice(1).join(" ") || "");
    }
  }, [user]);

  const showStatus = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => {
      setMessage({ text: "", type: "" });
    }, 4000);
  };

  const handleCancel = () => {
    if (user) {
      const parts = user.fullName ? user.fullName.trim().split(" ") : [];
      setFirstName(parts[0] || "");
      setLastName(parts.slice(1).join(" ") || "");
      showStatus("Changes discarded.", "error");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) {
      showStatus("First and last names are required.", "error");
      return;
    }
    setLoading(true);
    try {
      const fullName = `${firstName.trim()} ${lastName.trim()}`;
      await updateProfile(fullName);
      showStatus("Profile updated successfully!", "success");
    } catch (err) {
      showStatus(err.message || "Failed to save changes", "error");
    } finally {
      setLoading(false);
    }
  };

  const getInitials = () => {
    if (user?.fullName) {
      return user.fullName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase();
    }
    return user?.username?.slice(0, 2).toUpperCase() || "?";
  };

  return (
    <Layout>
      <div className="max-w-xl mx-auto py-8">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm transition duration-300 hover:shadow-md">
          {/* Header */}
          <div className="flex flex-col items-center text-center mb-6">
            <div className="relative mb-4">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white text-3xl font-extrabold shadow-lg shadow-blue-500/20 transition-transform duration-300 hover:scale-105">
                {getInitials()}
              </div>
              <span
                className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"
                title="Online"
              ></span>
            </div>
            <h1 className="text-2xl font-bold text-slate-800">
              {user?.fullName || "User"}
            </h1>
            <p className="text-sm text-slate-400 mt-1">{user?.email}</p>
          </div>

          <hr className="border-slate-100 my-6" />

          {/* Status Message */}
          {message.text && (
            <div
              className={`p-3.5 mb-5 rounded-xl text-center text-sm font-semibold border ${
                message.type === "success"
                  ? "bg-green-50 text-green-700 border-green-200 animate-fade-in"
                  : "bg-red-50 text-red-700 border-red-200 animate-fade-in"
              }`}
            >
              {message.text}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <User size={14} className="text-blue-500" /> First Name
              </label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Enter your first name"
                required
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <UserCheck size={14} className="text-blue-500" /> Last Name
              </label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Enter your last name"
                required
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Mail size={14} className="text-blue-500" /> Email Address
              </label>
              <input
                type="email"
                value={user?.email || ""}
                disabled
                className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-sm text-slate-500 cursor-not-allowed opacity-75"
              />
              <span className="text-[11px] text-slate-400 flex items-center gap-1 mt-1">
                <Lock size={12} /> Email is linked to your account and cannot be changed.
              </span>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={handleCancel}
                className="flex-1 py-3 border border-slate-200 text-slate-500 font-semibold rounded-xl text-sm hover:bg-slate-50 transition border-solid cursor-pointer flex items-center justify-center gap-1.5 bg-transparent"
              >
                <Undo size={16} /> Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-sm transition shadow-sm border-none cursor-pointer flex items-center justify-center gap-1.5"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <CheckCircle size={16} /> Save Changes
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default Profile;
