import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Mail, Lock, ArrowLeft } from "lucide-react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError("");
    setSubmitting(true);
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      setLocalError(err.message || "Invalid credentials");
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
        <h1 className="text-2xl font-bold text-center text-[#0f172a] mb-8">Sign In</h1>

        {localError && (
          <div className="bg-red-50 text-red-600 border border-red-100 p-3 rounded-lg text-sm font-medium mb-6 text-center animate-fade-in">
            {localError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email input */}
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

          {/* Password input */}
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

          <div className="text-right">
            <a href="#" className="text-xs font-semibold text-[#7d7deb] hover:underline hover:text-blue-600">
              Recover Password
            </a>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 bg-[#7d7deb] hover:bg-[#07001f] text-white font-bold rounded-lg transition duration-300 border-none cursor-pointer flex items-center justify-center gap-2"
          >
            {submitting ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              "Sign In"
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
          <span>Don't have account yet?</span>
          <Link to="/register" className="text-[#7d7deb] hover:underline hover:text-blue-600 no-underline">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
