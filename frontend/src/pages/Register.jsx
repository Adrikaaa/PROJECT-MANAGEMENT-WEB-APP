import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Mail, Lock, User, UserCheck, ArrowLeft } from "lucide-react";

function Register() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError("");
    setSuccessMsg("");
    setSubmitting(true);
    try {
      const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
      await register(username.trim().toLowerCase(), email.trim(), password, fullName);
      setSuccessMsg("Account registered successfully! Redirecting to login...");
      setTimeout(() => {
        navigate("/login");
      }, 2500);
    } catch (err) {
      setLocalError(err.message || "Registration failed. Try a different username/email.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-[#e2e2e2] to-[#c9d6ff] flex items-center justify-center p-6 font-sans relative">
      {/* Back to Home Link */}
      <Link
        to="/"
        className="absolute top-6 left-6 flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition no-underline"
      >
        <ArrowLeft size={16} /> Back to Home
      </Link>

      <div className="bg-white w-full max-w-[450px] p-8 rounded-2xl shadow-[0_20px_35px_rgba(0,0,0,0.25)] transition duration-300">
        <h1 className="text-2xl font-bold text-center text-[#0f172a] mb-8">Register</h1>

        {localError && (
          <div className="bg-red-50 text-red-600 border border-red-100 p-3 rounded-lg text-sm font-medium mb-6 text-center animate-fade-in">
            {localError}
          </div>
        )}

        {successMsg && (
          <div className="bg-green-50 text-green-600 border border-green-100 p-3 rounded-lg text-sm font-medium mb-6 text-center animate-fade-in">
            {successMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* First & Last Name */}
          <div className="grid grid-cols-2 gap-4">
            <div className="relative border-b-2 border-slate-200 focus-within:border-[#7d7deb] transition-colors py-2 flex items-center">
              <User className="text-slate-400 absolute left-0" size={16} />
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First Name"
                required
                className="w-full bg-transparent border-none outline-none pl-6 pr-1 text-sm text-[#0f172a]"
              />
            </div>
            <div className="relative border-b-2 border-slate-200 focus-within:border-[#7d7deb] transition-colors py-2 flex items-center">
              <User className="text-slate-400 absolute left-0" size={16} />
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Last Name"
                required
                className="w-full bg-transparent border-none outline-none pl-6 pr-1 text-sm text-[#0f172a]"
              />
            </div>
          </div>

          {/* Username */}
          <div className="relative border-b-2 border-slate-200 focus-within:border-[#7d7deb] transition-colors py-2 flex items-center">
            <UserCheck className="text-slate-400 absolute left-0" size={18} />
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username (e.g. janesmith)"
              required
              className="w-full bg-transparent border-none outline-none pl-7 pr-3 text-sm text-[#0f172a]"
            />
          </div>

          {/* Email */}
          <div className="relative border-b-2 border-slate-200 focus-within:border-[#7d7deb] transition-colors py-2 flex items-center">
            <Mail className="text-slate-400 absolute left-0" size={18} />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              required
              className="w-full bg-transparent border-none outline-none pl-7 pr-3 text-sm text-[#0f172a]"
            />
          </div>

          {/* Password */}
          <div className="relative border-b-2 border-slate-200 focus-within:border-[#7d7deb] transition-colors py-2 flex items-center">
            <Lock className="text-slate-400 absolute left-0" size={18} />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              className="w-full bg-transparent border-none outline-none pl-7 pr-3 text-sm text-[#0f172a]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 mt-4 bg-[#7d7deb] hover:bg-[#07001f] text-white font-bold rounded-lg transition duration-300 border-none cursor-pointer flex items-center justify-center gap-2"
          >
            {submitting ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              "Register"
            )}
          </button>
        </form>

        <div className="text-center my-6 text-slate-400 text-sm font-medium">
          ----------or----------
        </div>

        <div className="flex justify-center space-x-4 mb-6">
          <div className="border border-slate-100 p-3 rounded-lg hover:bg-slate-50 cursor-pointer text-slate-600 text-xl font-bold flex items-center justify-center w-12 h-12">
            G
          </div>
          <div className="border border-slate-100 p-3 rounded-lg hover:bg-slate-50 cursor-pointer text-slate-600 text-xl font-bold flex items-center justify-center w-12 h-12">
            F
          </div>
        </div>

        <div className="flex justify-center items-center gap-2 text-sm font-bold text-slate-500 mt-4">
          <span>Already Have Account?</span>
          <Link to="/login" className="text-[#7d7deb] hover:underline hover:text-blue-600 no-underline">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
