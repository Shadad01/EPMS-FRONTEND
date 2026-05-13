import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import {
  getDepartmentById,
  updateDepartment
} from "../api/departmentApi";

function UpdateDepartment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    departmentCode: "",
    departmentName: "",
    grosssalary: "",
  });

  // FETCH DEPARTMENT
  const fetchDepartment = async () => {
    try {
      const res = await getDepartmentById(id);

      setForm(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchDepartment();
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
      await updateDepartment(id, form);

      alert("Department updated successfully");

      navigate("/department");

    } catch (error) {
      console.log(error);
      alert("Error updating department");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <div className="flex-1 flex justify-center items-center p-6">

        <div className="bg-white w-full max-w-xl p-8 rounded-xl shadow-lg">

          <h1 className="text-3xl font-bold mb-6 text-center text-gray-700">
            Update Department
          </h1>

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              name="departmentCode"
              value={form.departmentCode}
              onChange={handleChange}
              placeholder="Department Code"
              className="border p-3 rounded w-full"
            />

            <input
              name="departmentName"
              value={form.departmentName}
              onChange={handleChange}
              placeholder="Department Name"
              className="border p-3 rounded w-full"
            />

            <input
              type="number"
              name="grosssalary"
              value={form.grosssalary}
              onChange={handleChange}
              placeholder="Gross Salary"
              className="border p-3 rounded w-full"
            />

            <button
              type="submit"
              className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700"
            >
              Update Department
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default UpdateDepartment;