import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowLeft,
} from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:5000/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Invalid credentials. Please try again.");
        return;
      }

      localStorage.setItem("token", data.token);

      navigate("/dashboard");

    } catch (error) {
      console.log(error);

      setError("Unable to connect to server. Please try again.");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-emerald-50 flex flex-col items-center justify-center px-4">

      {/* Back */}
      <div className="w-full max-w-sm mb-5">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-800 text-sm transition"
        >
          <ArrowLeft size={15} strokeWidth={1.8} />
          Back to Home
        </Link>
      </div>

      {/* Card */}
      <div className="w-full max-w-sm bg-white border border-emerald-100 rounded-2xl shadow-xl overflow-hidden">

        {/* Header */}
        <div className="px-8 py-6 border-b border-emerald-100 flex items-center gap-3">

          <div className="w-11 h-11 bg-emerald-600 rounded-xl flex items-center justify-center shadow-sm">
            <Lock size={19} className="text-white" strokeWidth={1.8} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-emerald-900">
              Admin Login
            </h1>

            <p className="text-sm text-emerald-600 mt-0.5">
              Restricted to authorized personnel only
            </p>
          </div>

        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="px-8 py-6 space-y-5">

          {/* Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3 flex items-center gap-2">
              <span>⚠</span>
              {error}
            </div>
          )}

          {/* Email */}
          <div>
            <label className="text-xs font-semibold text-emerald-700 tracking-wide uppercase block mb-2">
              Email
            </label>

            <div className="relative">

              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-500">
                <Mail size={16} strokeWidth={1.8} />
              </span>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="admin@epms.rw"
                className="w-full bg-emerald-50 border border-emerald-200 text-gray-700 placeholder-gray-400 text-sm rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-xs font-semibold text-emerald-700 tracking-wide uppercase block mb-2">
              Password
            </label>

            <div className="relative">

              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-500">
                <Lock size={16} strokeWidth={1.8} />
              </span>

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="w-full bg-emerald-50 border border-emerald-200 text-gray-700 placeholder-gray-400 text-sm rounded-xl pl-10 pr-11 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500 hover:text-emerald-700 transition"
              >
                {showPassword ? (
                  <EyeOff size={16} strokeWidth={1.8} />
                ) : (
                  <Eye size={16} strokeWidth={1.8} />
                )}
              </button>

            </div>
          </div>

          {/* Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold py-3 rounded-xl transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Lock size={15} strokeWidth={1.8} />

              {loading ? "Logging in..." : "Login to Dashboard"}
            </button>
          </div>

        </form>
      </div>

      {/* Footer */}
      <p className="text-sm text-emerald-500 mt-6">
        © 2026 EPMS · Kigali, Rwanda
      </p>

    </div>
  );
}

export default Login;