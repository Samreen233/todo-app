import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom"; // Added hooks
import { useAuth } from "../context/AuthContext"; // Ensure path is correct
import { AlertCircle, UserCircle, Loader2 } from "lucide-react";

const Login = () => {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // This finds where the user was trying to go before being redirected to login
  // Defaults to "/dashboard" if they came to the login page directly
  const from = location.state?.from?.pathname || "/dashboard";

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      // 1. Wait for the login logic to complete in the Context
      await login({ email: identifier, password });

      // 2. SUCCESS: Redirect to the intended page
      navigate(from, { replace: true });
    } catch (err) {
      const serverMessage =
        err.response?.data?.message || "Unauthorized: Access Denied";
      setError(serverMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-[85vh] items-center justify-center px-4">
      <div className="glass-card w-full max-w-md rounded-3xl p-10 relative overflow-hidden border border-white/10 bg-slate-900/40 backdrop-blur-xl">
        {error && (
          <div className="absolute top-0 left-0 right-0 bg-red-500/20 border-b border-red-500/50 p-3 flex items-center justify-center gap-2 animate-in slide-in-from-top">
            <AlertCircle size={16} className="text-red-400" />
            <span className="text-xs font-bold text-red-200 uppercase tracking-tight">
              {error}
            </span>
          </div>
        )}

        <div className="text-center mb-8 mt-4">
          <h2 className="text-3xl font-bold text-white tracking-tight">
            Operator Login
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Enter your identity to access NEXUS.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">
              Email
            </label>
            <div className="relative mt-1">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                <UserCircle size={18} />
              </span>
              <input
                type="text"
                placeholder="admin@gmail.com"
                className="w-full rounded-xl bg-slate-950 border border-white/5 pl-11 pr-4 py-3 text-white focus:border-indigo-500 outline-none transition"
                onChange={(e) => setIdentifier(e.target.value)}
                required
                disabled={isSubmitting}
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="mt-1 w-full rounded-xl bg-slate-950 border border-white/5 px-4 py-3 text-white focus:border-indigo-500 outline-none transition"
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={isSubmitting}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-indigo-600 to-violet-600 py-4 font-bold text-white hover:opacity-90 transition shadow-2xl shadow-indigo-500/40 transform active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                VERIFYING...
              </>
            ) : (
              "Authorize"
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-slate-400 text-sm">
            New operator?{" "}
            <Link
              to="/register"
              className="text-indigo-400 font-bold hover:text-indigo-300 transition underline underline-offset-4"
            >
              Apply for Access
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
