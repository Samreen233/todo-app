import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { UserPlus, AlertCircle, CheckCircle2 } from "lucide-react";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [status, setStatus] = useState({ type: "", msg: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/user/register", formData);

      setStatus({
        type: "success",
        msg: "Account created successfully",
      });

      setTimeout(() => {
        navigate("/");
      }, 800);
    } catch (err) {
      setStatus({
        type: "error",
        msg: err.response?.data?.message || "Registration failed",
      });
    }
  };

  return (
    <div className="flex min-h-[85vh] items-center justify-center px-4">
      <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 w-full max-w-md rounded-3xl p-10 relative overflow-hidden shadow-2xl">
        {status.msg && (
          <div
            className={`absolute top-0 left-0 right-0 p-3 flex justify-center items-center gap-2 animate-bounce ${status.type === "success" ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"}`}
          >
            {status.type === "success" ? (
              <CheckCircle2 size={16} />
            ) : (
              <AlertCircle size={16} />
            )}
            <span className="text-xs font-bold uppercase tracking-widest">
              {status.msg}
            </span>
          </div>
        )}
        <div className="text-center mb-8 mt-4">
          <h2 className="text-3xl font-black text-white tracking-tighter">
            JOIN NEXUS
          </h2>
          <p className="text-slate-400 text-sm">
            Create your secure operator profile.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5">
          {["username", "email", "password"].map((field) => (
            <div key={field}>
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 ml-1">
                {field}
              </label>
              <input
                type={field === "password" ? "password" : "text"}
                className="mt-1 w-full rounded-xl bg-slate-950 border border-white/5 px-4 py-3 text-white focus:border-indigo-500 outline-none transition-all placeholder:text-slate-800"
                placeholder={`Enter ${field}...`}
                onChange={(e) =>
                  setFormData({ ...formData, [field]: e.target.value })
                }
                required
              />
              <p className="text-[9px] text-slate-600 mt-1 ml-1">
                Required field for authorization.
              </p>
            </div>
          ))}
          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-600 py-4 font-black text-white hover:bg-indigo-500 transition shadow-lg shadow-indigo-500/20 uppercase tracking-widest"
          >
            Initialize Account
          </button>
        </form>
        <p className="mt-8 text-center text-sm text-slate-500">
          Already verified?{" "}
          <Link to="/" className="text-indigo-400 font-bold hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
