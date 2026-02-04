import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Loader2 } from "lucide-react";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  // 1. If we are still checking the cookie, show a full-screen loader
  // This prevents the "flash" of the login page on refresh
  if (loading) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-slate-950 gap-4">
        <Loader2 className="animate-spin text-indigo-500" size={48} />
        <p className="text-slate-400 font-mono text-sm tracking-widest animate-pulse">
          VERIFYING CREDENTIALS...
        </p>
      </div>
    );
  }

  // 2. If no user is found, redirect to login
  // We save the 'state' so we can send them back where they were after login
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 3. If user exists, render the protected component (e.g., Dashboard)
  return children;
};

export default ProtectedRoute;