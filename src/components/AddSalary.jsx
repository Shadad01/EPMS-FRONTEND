import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { createSalary } from "../api/salaryApi";
import { getEmployees } from "../api/employeeApi";
import { Wallet, Users, TrendingDown, Calendar, Save, ArrowLeft } from "lucide-react";

function AddSalary() {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    employee: "",
    grossSalary: "",
    totalDeduction: "",
    month: ""
  });

  const fetchEmployees = async () => {
    try {
      const res = await getEmployees();
      setEmployees(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createSalary(form);
      alert("Salary added successfully");
      navigate("/salary");
    } catch (error) {
      console.log(error);
      alert("Error adding salary");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-white border border-gray-200 text-gray-800 placeholder-gray-300 text-sm rounded-lg pl-9 pr-4 py-2.5 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors duration-150";

  const selectClass =
    "w-full bg-white border border-gray-200 text-gray-800 text-sm rounded-lg pl-9 pr-4 py-2.5 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors duration-150 appearance-none";

  const labelClass =
    "text-xs font-medium text-gray-500 tracking-wide uppercase block mb-1.5";

  const iconClass =
    "absolute left-3 top-1/2 -translate-y-1/2 text-gray-400";

  return (
    <div className="flex min-h-screen bg-gray-50">

      <Sidebar />

      <div className="flex-1 flex items-center justify-center p-8">

        <div className="w-full max-w-lg">

          {/* Back button */}
          <button
            onClick={() => navigate("/salary")}
            className="flex items-center gap-2 text-gray-400 hover:text-gray-700 text-sm mb-6 transition-colors duration-150"
          >
            <ArrowLeft size={15} strokeWidth={1.5} />
            Back to Salaries
          </button>

          {/* Card */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">

            {/* Card Header */}
            <div className="px-8 py-5 border-b border-gray-100 flex items-center gap-3">
              <div className="w-9 h-9 bg-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <Wallet size={17} className="text-white" strokeWidth={1.5} />
              </div>
              <div>
                <h1 className="text-base font-semibold text-gray-800">
                  Salary Registration
                </h1>
                <p className="text-xs text-gray-400 mt-0.5">
                  Fill in the details to add a new salary record
                </p>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="px-8 py-6 space-y-5">

              {/* Employee */}
              <div>
                <label className={labelClass}>Employee</label>
                <div className="relative">
                  <span className={iconClass}><Users size={15} strokeWidth={1.5} /></span>
                  <select
                    name="employee"
                    value={form.employee}
                    onChange={handleChange}
                    className={selectClass}
                    required
                  >
                    <option value="">Select Employee</option>
                    {employees.map((emp) => (
                      <option key={emp._id} value={emp._id}>
                        {emp.firstName} {emp.lastName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Gross Salary */}
              <div>
                <label className={labelClass}>Gross Salary</label>
                <div className="relative">
                  <span className={iconClass}><Wallet size={15} strokeWidth={1.5} /></span>
                  <input
                    type="number"
                    name="grossSalary"
                    value={form.grossSalary}
                    onChange={handleChange}
                    placeholder="e.g. 500000"
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              {/* Total Deduction */}
              <div>
                <label className={labelClass}>Total Deduction</label>
                <div className="relative">
                  <span className={iconClass}><TrendingDown size={15} strokeWidth={1.5} /></span>
                  <input
                    type="number"
                    name="totalDeduction"
                    value={form.totalDeduction}
                    onChange={handleChange}
                    placeholder="e.g. 50000"
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              {/* Month */}
              <div>
                <label className={labelClass}>Month</label>
                <div className="relative">
                  <span className={iconClass}><Calendar size={15} strokeWidth={1.5} /></span>
                  <input
                    type="month"
                    name="month"
                    value={form.month}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="border-t border-gray-100 pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => navigate("/salary")}
                  className="flex-1 py-2.5 rounded-lg border border-gray-200 text-gray-500 text-sm hover:bg-gray-50 hover:text-gray-700 transition-all duration-150"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save size={15} strokeWidth={1.5} />
                  {loading ? "Saving..." : "Save Salary"}
                </button>
              </div>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AddSalary;