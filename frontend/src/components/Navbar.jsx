import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Shield, LogOut, UserPlus, Loader2 } from "lucide-react";

const Navbar = () => {
  const { user, logout, loading } = useAuth();

  return (
    <nav className="h-20 border-b border-white/5 bg-slate-950/50 backdrop-blur-md flex items-center px-8 justify-between sticky top-0 z-50">
      {/* Logo */}
      <Link
        to="/"
        className="flex items-center gap-2 text-xl font-black text-white tracking-tighter italic"
      >
        <Shield className="text-indigo-500 fill-indigo-500/20" /> NEXUS.OS
      </Link>

      <div className="flex items-center gap-4">
        {loading ? (
          /* Subtle loader while checking auth status */
          <Loader2 className="animate-spin text-slate-500" size={20} />
        ) : user ? (
          /* Logged In View */
          <div className="flex items-center gap-6">
            <span className="text-slate-400 font-medium hidden md:block">
              Welcome,{" "}
              <span className="text-indigo-400">{user.username || "User"}</span>
            </span>
            <button
              onClick={logout}
              className="flex items-center gap-2 text-sm font-bold text-red-400 bg-red-400/10 px-4 py-2 rounded-lg hover:bg-red-400/20 transition border border-red-400/20"
            >
              <LogOut size={14} /> LOG OUT
            </button>
          </div>
        ) : (
          /* Logged Out View */
          <div className="flex items-center gap-4">
            {/* <Link to="/login" className="text-slate-300 hover:text-white transition font-bold">
              SIGN IN
            </Link> */}
            <Link
              to="/register"
              className="flex items-center gap-2 text-sm font-bold text-white bg-indigo-600 px-5 py-2.5 rounded-xl hover:bg-indigo-500 transition shadow-lg shadow-indigo-500/20"
            >
              <UserPlus size={14} /> INITIALIZE
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
