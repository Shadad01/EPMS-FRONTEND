import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { createDepartment } from "../api/departmentApi";
import { Building2, Hash, Wallet, Save, ArrowLeft } from "lucide-react";

function AddDepartment() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    departmentCode: "",
    departmentName: "",
    grosssalary: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await createDepartment({
        ...form,
        grosssalary: Number(form.grosssalary)
      });

      alert("Department added successfully");
      navigate("/department");

    } catch (error) {
      const serverData = error.response?.data;
      const message =
        serverData?.message ||
        (typeof serverData === "string" ? serverData : JSON.stringify(serverData)) ||
        error.message ||
        "Unknown error";

      console.error("Add department failed:", serverData || error);
      alert(`Error adding department: ${message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">

      <Sidebar />

      <div className="flex-1 flex items-center justify-center p-8">

        <div className="w-full max-w-lg">

          {/* Back button */}
          <button
            onClick={() => navigate("/department")}
            className="flex items-center gap-2 text-gray-400 hover:text-gray-700 text-sm mb-6 transition-colors duration-150"
          >
            <ArrowLeft size={15} strokeWidth={1.5} />
            Back to Departments
          </button>

          {/* Card */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">

            {/* Card Header */}
            <div className="px-8 py-5 border-b border-gray-100 flex items-center gap-3">
              <div className="w-9 h-9 bg-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <Building2 size={17} className="text-white" strokeWidth={1.5} />
              </div>
              <div>
                <h1 className="text-base font-semibold text-gray-800">
                  Department Registration
                </h1>
                <p className="text-xs text-gray-400 mt-0.5">
                  Fill in the details to add a new department
                </p>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="px-8 py-6 space-y-5">

              {/* Department Code */}
              <div>
                <label className="text-xs font-medium text-gray-500 tracking-wide uppercase block mb-1.5">
                  Department Code
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <Hash size={15} strokeWidth={1.5} />
                  </span>
                  <input
                    type="text"
                    name="departmentCode"
                    value={form.departmentCode}
                    onChange={handleChange}
                    placeholder="e.g. HR-001"
                    className="w-full bg-white border border-gray-200 text-gray-800 placeholder-gray-300 text-sm rounded-lg pl-9 pr-4 py-2.5 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors duration-150"
                    required
                  />
                </div>
              </div>

              {/* Department Name */}
              <div>
                <label className="text-xs font-medium text-gray-500 tracking-wide uppercase block mb-1.5">
                  Department Name
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <Building2 size={15} strokeWidth={1.5} />
                  </span>
                  <input
                    type="text"
                    name="departmentName"
                    value={form.departmentName}
                    onChange={handleChange}
                    placeholder="e.g. Human Resources"
                    className="w-full bg-white border border-gray-200 text-gray-800 placeholder-gray-300 text-sm rounded-lg pl-9 pr-4 py-2.5 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors duration-150"
                    required
                  />
                </div>
              </div>

              {/* Gross Salary */}
              <div>
                <label className="text-xs font-medium text-gray-500 tracking-wide uppercase block mb-1.5">
                  Gross Salary
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <Wallet size={15} strokeWidth={1.5} />
                  </span>
                  <input
                    type="number"
                    name="grosssalary"
                    value={form.grosssalary}
                    onChange={handleChange}
                    placeholder="e.g. 50000"
                    className="w-full bg-white border border-gray-200 text-gray-800 placeholder-gray-300 text-sm rounded-lg pl-9 pr-4 py-2.5 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors duration-150"
                    required
                  />
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-100 pt-4 flex gap-3">

                {/* Cancel */}
                <button
                  type="button"
                  onClick={() => navigate("/department")}
                  className="flex-1 py-2.5 rounded-lg border border-gray-200 text-gray-500 text-sm hover:bg-gray-50 hover:text-gray-700 transition-all duration-150"
                >
                  Cancel
                </button>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save size={15} strokeWidth={1.5} />
                  {loading ? "Saving..." : "Save Department"}
                </button>

              </div>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AddDepartment;