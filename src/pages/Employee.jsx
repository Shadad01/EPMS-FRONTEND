import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { getEmployees, deleteEmployee } from "../api/employeeApi";
import { Link } from "react-router-dom";
import { Edit, Trash2, Users, Plus } from "lucide-react";

function Employee() {
  const [employees, setEmployees] = useState([]);

  const fetchEmployees = async () => {
    try {
      const res = await getEmployees();
      setEmployees(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?"))
      return;

    try {
      await deleteEmployee(id);
      fetchEmployees();
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div className="flex min-h-screen bg-emerald-50">

      <Sidebar />

      <div className="flex-1 p-8 overflow-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-sm">
              <Users size={18} className="text-white" strokeWidth={1.8} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-emerald-900">
                Employees
              </h1>

              <p className="text-sm text-emerald-600">
                {employees.length} total records
              </p>
            </div>
          </div>

          <Link
            to="/add-employee"
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm px-4 py-2.5 rounded-lg transition-all duration-200 shadow-sm"
          >
            <Plus size={16} strokeWidth={1.8} />
            Add Employee
          </Link>

        </div>

        {/* Table */}
        <div className="bg-white border border-emerald-100 rounded-2xl shadow-sm overflow-hidden">

          <div className="overflow-x-auto">
            <table className="w-full text-sm">

              <thead className="bg-emerald-100">
                <tr>
                  <th className="px-4 py-4 text-left text-xs text-emerald-700 uppercase tracking-wider font-semibold">
                    Emp No
                  </th>

                  <th className="px-4 py-4 text-left text-xs text-emerald-700 uppercase tracking-wider font-semibold">
                    First Name
                  </th>

                  <th className="px-4 py-4 text-left text-xs text-emerald-700 uppercase tracking-wider font-semibold">
                    Last Name
                  </th>

                  <th className="px-4 py-4 text-left text-xs text-emerald-700 uppercase tracking-wider font-semibold">
                    Position
                  </th>

                  <th className="px-4 py-4 text-left text-xs text-emerald-700 uppercase tracking-wider font-semibold">
                    Telephone
                  </th>

                  <th className="px-4 py-4 text-left text-xs text-emerald-700 uppercase tracking-wider font-semibold">
                    Gender
                  </th>

                  <th className="px-4 py-4 text-left text-xs text-emerald-700 uppercase tracking-wider font-semibold">
                    Hired Date
                  </th>

                  <th className="px-4 py-4 text-left text-xs text-emerald-700 uppercase tracking-wider font-semibold">
                    Department
                  </th>

                  <th className="px-4 py-4 text-left text-xs text-emerald-700 uppercase tracking-wider font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-emerald-100">
                {employees.length > 0 ? (
                  employees.map((emp) => (
                    <tr
                      key={emp._id}
                      className="hover:bg-emerald-50 transition duration-150"
                    >
                      <td className="px-4 py-4 text-gray-700 font-semibold">
                        {emp.employeeNumber}
                      </td>

                      <td className="px-4 py-4 text-gray-700">
                        {emp.firstName}
                      </td>

                      <td className="px-4 py-4 text-gray-700">
                        {emp.lastName}
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {emp.position || "—"}
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {emp.telephone || "—"}
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={`text-xs px-3 py-1 rounded-full font-semibold ${
                            emp.gender === "Male"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-pink-100 text-pink-700"
                          }`}
                        >
                          {emp.gender || "—"}
                        </span>
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {emp.hiredDate
                          ? new Date(emp.hiredDate).toLocaleDateString()
                          : "—"}
                      </td>

                      <td className="px-4 py-4">
                        <span className="bg-emerald-100 text-emerald-700 text-xs px-3 py-1 rounded-full font-semibold">
                          {emp.department?.departmentName || "No Dept"}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">

                          <Link
                            to={`/update-employee/${emp._id}`}
                            className="p-2 rounded-lg bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition"
                          >
                            <Edit size={16} />
                          </Link>

                          <button
                            onClick={() => handleDelete(emp._id)}
                            className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition"
                          >
                            <Trash2 size={16} strokeWidth={1.8} />
                          </button>

                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="9"
                      className="text-center py-12 text-emerald-500 text-sm"
                    >
                      No employees found
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Employee;