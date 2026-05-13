import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import {
  getSalaryById,
  updateSalary
} from "../api/salaryApi";

function UpdateSalary() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    employee: "",
    grossSalary: "",
    totalDeduction: "",
    month: "",
  });

  // FETCH SALARY
  const fetchSalary = async () => {
    try {
      const res = await getSalaryById(id);

      setForm(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchSalary();
  }, []);

  // HANDLE CHANGE
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateSalary(id, form);

      alert("Salary updated successfully");

      navigate("/salary");

    } catch (error) {
      console.log(error);
      alert("Error updating salary");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <div className="flex-1 flex justify-center items-center p-6">

        <div className="bg-white w-full max-w-xl p-8 rounded-xl shadow-lg">

          <h1 className="text-3xl font-bold mb-6 text-center text-gray-700">
            Update Salary
          </h1>

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              name="employee"
              value={form.employee}
              onChange={handleChange}
              placeholder="Employee ID"
              className="border p-3 rounded w-full"
            />

            <input
              type="number"
              name="grossSalary"
              value={form.grossSalary}
              onChange={handleChange}
              placeholder="Gross Salary"
              className="border p-3 rounded w-full"
            />

            <input
              type="number"
              name="totalDeduction"
              value={form.totalDeduction}
              onChange={handleChange}
              placeholder="Total Deduction"
              className="border p-3 rounded w-full"
            />

            <input
              type="month"
              name="month"
              value={form.month}
              onChange={handleChange}
              className="border p-3 rounded w-full"
            />

            <button
              type="submit"
              className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700"
            >
              Update Salary
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default UpdateSalary;