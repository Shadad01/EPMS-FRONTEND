import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { UserPlus, Mail, Lock, Eye, EyeOff, ArrowLeft } from "lucide-react";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:5000/admin/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Registration failed. Please try again.");
        return;
      }

      navigate("/login");

    } catch (error) {
      console.log(error);
      setError("Unable to connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center px-4">

      {/* Back to login */}
      <div className="w-full max-w-sm mb-5">
        <Link
          to="/login"
          className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-300 text-sm transition-colors duration-150"
        >
          <ArrowLeft size={14} strokeWidth={1.5} />
          Back to Login
        </Link>
      </div>

      {/* Card */}
      <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-xl shadow-xl overflow-hidden">

        {/* Card Header */}
        <div className="px-8 py-6 border-b border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-700 rounded-lg flex items-center justify-center flex-shrink-0">
            <UserPlus size={18} className="text-white" strokeWidth={1.5} />
          </div>
          <div>
            <h1 className="text-base font-semibold text-slate-100">Admin Register</h1>
            <p className="text-xs text-slate-500 mt-0.5">Create a new administrator account</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleRegister} className="px-8 py-6 space-y-5">

          {/* Error message */}
          {error && (
            <div className="bg-red-950 border border-red-900 text-red-300 text-xs rounded-lg px-4 py-3 flex items-center gap-2">
              <span className="text-red-400">⚠</span>
              {error}
            </div>
          )}

          {/* Email */}
          <div>
            <label className="text-xs font-medium text-slate-400 tracking-wide uppercase block mb-1.5">
              Email
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                <Mail size={15} strokeWidth={1.5} />
              </span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="admin@smartpark.rw"
                className="w-full bg-slate-800 border border-slate-700 text-slate-200 placeholder-slate-600 text-sm rounded-lg pl-9 pr-4 py-2.5 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors duration-150"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-xs font-medium text-slate-400 tracking-wide uppercase block mb-1.5">
              Password
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                <Lock size={15} strokeWidth={1.5} />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Create a strong password"
                className="w-full bg-slate-800 border border-slate-700 text-slate-200 placeholder-slate-600 text-sm rounded-lg pl-9 pr-10 py-2.5 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors duration-150"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
              >
                {showPassword
                  ? <EyeOff size={15} strokeWidth={1.5} />
                  : <Eye size={15} strokeWidth={1.5} />
                }
              </button>
            </div>
          </div>

          {/* Submit */}
          <div className="border-t border-slate-800 pt-4 space-y-3">
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-600 text-white text-sm font-medium py-2.5 rounded-lg transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <UserPlus size={14} strokeWidth={1.5} />
              {loading ? "Registering..." : "Create Admin Account"}
            </button>

            <p className="text-xs text-center text-slate-600">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-400 hover:text-blue-300 transition-colors">
                Login here
              </Link>
            </p>
          </div>

        </form>

      </div>

      {/* Footer note */}
      <p className="text-xs text-slate-700 mt-6">
        © 2024 SMARTPARK Enterprise Suite · Kigali, Rwanda
      </p>

    </div>
  );
}

export default Register;