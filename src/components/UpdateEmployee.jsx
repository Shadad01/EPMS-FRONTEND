import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { getEmployeeById, updateEmployee } from "../api/employeeApi";

function UpdateEmployee() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    employeeNumber: "",
    firstName: "",
    lastName: "",
    position: "",
    telephone: "",
  });

  // FETCH SINGLE EMPLOYEE
  const fetchEmployee = async () => {
    try {
      const res = await getEmployeeById(id);

      setForm(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchEmployee();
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
      await updateEmployee(id, form);

      alert("Employee updated successfully");

      navigate("/employee");
    } catch (error) {
      console.log(error);
      alert("Error updating employee");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <div className="flex-1 flex justify-center items-center p-6">

        <div className="bg-white w-full max-w-2xl p-8 rounded-xl shadow-lg">

          <h1 className="text-3xl font-bold mb-6 text-center">
            Update Employee
          </h1>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-2 gap-4"
          >

            <input
              name="employeeNumber"
              value={form.employeeNumber}
              onChange={handleChange}
              placeholder="Employee Number"
              className="border p-2 rounded"
            />

            <input
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              placeholder="First Name"
              className="border p-2 rounded"
            />

            <input
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              placeholder="Last Name"
              className="border p-2 rounded"
            />

            <input
              name="position"
              value={form.position}
              onChange={handleChange}
              placeholder="Position"
              className="border p-2 rounded"
            />

            <input
              name="telephone"
              value={form.telephone}
              onChange={handleChange}
              placeholder="Telephone"
              className="border p-2 rounded"
            />

            <button
              type="submit"
              className="bg-blue-600 text-white py-2 rounded col-span-2"
            >
              Update Employee
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default UpdateEmployee;