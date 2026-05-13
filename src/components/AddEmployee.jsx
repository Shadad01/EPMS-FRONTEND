import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { createEmployee } from "../api/employeeApi";
import { getDepartments } from "../api/departmentApi";
import {
  Users, Hash, MapPin, Briefcase, Phone,
  Calendar, Building2, Save, ArrowLeft, User
} from "lucide-react";

function AddEmployee() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    employeeNumber: "",
    firstName: "",
    lastName: "",
    address: "",
    position: "",
    telephone: "",
    gender: "",
    hiredDate: "",
    department: ""
  });

  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const res = await getDepartments();
        setDepartments(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchDepartments();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createEmployee(form);
      alert("Employee added successfully");
      navigate("/employee");
    } catch (error) {
      console.error("Add employee failed:", error.response?.data || error.message || error);
      alert("Error adding employee");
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

        <div className="w-full max-w-3xl">

          {/* Back button */}
          <button
            onClick={() => navigate("/employee")}
            className="flex items-center gap-2 text-gray-400 hover:text-gray-700 text-sm mb-6 transition-colors duration-150"
          >
            <ArrowLeft size={15} strokeWidth={1.5} />
            Back to Employees
          </button>

          {/* Card */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">

            {/* Card Header */}
            <div className="px-8 py-5 border-b border-gray-100 flex items-center gap-3">
              <div className="w-9 h-9 bg-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <Users size={17} className="text-white" strokeWidth={1.5} />
              </div>
              <div>
                <h1 className="text-base font-semibold text-gray-800">
                  Employee Registration
                </h1>
                <p className="text-xs text-gray-400 mt-0.5">
                  Fill in the details to add a new employee
                </p>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="px-8 py-6">

              <div className="grid grid-cols-2 gap-5">

                {/* Employee Number */}
                <div>
                  <label className={labelClass}>Employee Number</label>
                  <div className="relative">
                    <span className={iconClass}><Hash size={15} strokeWidth={1.5} /></span>
                    <input
                      name="employeeNumber"
                      value={form.employeeNumber}
                      onChange={handleChange}
                      placeholder="e.g. EMP-001"
                      className={inputClass}
                      required
                    />
                  </div>
                </div>

                {/* First Name */}
                <div>
                  <label className={labelClass}>First Name</label>
                  <div className="relative">
                    <span className={iconClass}><User size={15} strokeWidth={1.5} /></span>
                    <input
                      name="firstName"
                      value={form.firstName}
                      onChange={handleChange}
                      placeholder="e.g. John"
                      className={inputClass}
                      required
                    />
                  </div>
                </div>

                {/* Last Name */}
                <div>
                  <label className={labelClass}>Last Name</label>
                  <div className="relative">
                    <span className={iconClass}><User size={15} strokeWidth={1.5} /></span>
                    <input
                      name="lastName"
                      value={form.lastName}
                      onChange={handleChange}
                      placeholder="e.g. Doe"
                      className={inputClass}
                      required
                    />
                  </div>
                </div>

                {/* Address */}
                <div>
                  <label className={labelClass}>Address</label>
                  <div className="relative">
                    <span className={iconClass}><MapPin size={15} strokeWidth={1.5} /></span>
                    <input
                      name="address"
                      value={form.address}
                      onChange={handleChange}
                      placeholder="e.g. Kigali, Rwanda"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Position */}
                <div>
                  <label className={labelClass}>Position</label>
                  <div className="relative">
                    <span className={iconClass}><Briefcase size={15} strokeWidth={1.5} /></span>
                    <input
                      name="position"
                      value={form.position}
                      onChange={handleChange}
                      placeholder="e.g. Software Engineer"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Telephone */}
                <div>
                  <label className={labelClass}>Telephone</label>
                  <div className="relative">
                    <span className={iconClass}><Phone size={15} strokeWidth={1.5} /></span>
                    <input
                      name="telephone"
                      value={form.telephone}
                      onChange={handleChange}
                      placeholder="e.g. +250 700 000 000"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Gender */}
                <div>
                  <label className={labelClass}>Gender</label>
                  <div className="relative">
                    <span className={iconClass}><User size={15} strokeWidth={1.5} /></span>
                    <select
                      name="gender"
                      value={form.gender}
                      onChange={handleChange}
                      className={selectClass}
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>
                </div>

                {/* Hire Date */}
                <div>
                  <label className={labelClass}>Hire Date</label>
                  <div className="relative">
                    <span className={iconClass}><Calendar size={15} strokeWidth={1.5} /></span>
                    <input
                      type="date"
                      name="hiredDate"
                      value={form.hiredDate}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Department */}
                <div className="col-span-2">
                  <label className={labelClass}>Department</label>
                  <div className="relative">
                    <span className={iconClass}><Building2 size={15} strokeWidth={1.5} /></span>
                    <select
                      name="department"
                      value={form.department}
                      onChange={handleChange}
                      className={selectClass}
                      required
                    >
                      <option value="">Select Department</option>
                      {departments.map((dept) => (
                        <option key={dept._id} value={dept._id}>
                          {dept.departmentName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

              </div>

              {/* Buttons */}
              <div className="border-t border-gray-100 pt-5 mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => navigate("/employee")}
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
                  {loading ? "Saving..." : "Save Employee"}
                </button>
              </div>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AddEmployee;