import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { Link } from "react-router-dom";
import { Edit, Trash2, Building2, Plus } from "lucide-react";
import { getDepartments, deleteDepartment } from "../api/departmentApi";

function Department() {
  const [departments, setDepartments] = useState([]);

  const fetchDepartments = async () => {
    try {
      const res = await getDepartments();
      setDepartments(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this department?"))
      return;

    try {
      await deleteDepartment(id);
      fetchDepartments();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  return (
    <div className="flex min-h-screen bg-emerald-50">

      <Sidebar />

      <div className="flex-1 p-8 overflow-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-sm">
              <Building2 size={18} className="text-white" strokeWidth={1.8} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-emerald-900">
                Departments
              </h1>

              <p className="text-sm text-emerald-600">
                {departments.length} total records
              </p>
            </div>
          </div>

          <Link
            to="/add-department"
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm px-4 py-2.5 rounded-lg transition-all duration-200 shadow-sm"
          >
            <Plus size={16} strokeWidth={1.8} />
            Add Department
          </Link>
        </div>

        {/* Table Card */}
        <div className="bg-white border border-emerald-100 rounded-2xl shadow-sm overflow-hidden">

          <div className="overflow-x-auto">
            <table className="w-full text-sm">

              <thead className="bg-emerald-100">
                <tr>
                  <th className="px-5 py-4 text-left text-xs text-emerald-700 uppercase tracking-wider font-semibold">
                    Department Code
                  </th>

                  <th className="px-5 py-4 text-left text-xs text-emerald-700 uppercase tracking-wider font-semibold">
                    Department Name
                  </th>

                  <th className="px-5 py-4 text-left text-xs text-emerald-700 uppercase tracking-wider font-semibold">
                    Gross Salary
                  </th>

                  <th className="px-5 py-4 text-left text-xs text-emerald-700 uppercase tracking-wider font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-emerald-100">
                {departments.length > 0 ? (
                  departments.map((dept) => (
                    <tr
                      key={dept._id}
                      className="hover:bg-emerald-50 transition duration-150"
                    >
                      <td className="px-5 py-4">
                        <span className="bg-emerald-100 text-emerald-700 text-xs px-3 py-1 rounded-full font-semibold">
                          {dept.departmentCode}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-gray-700 font-medium">
                        {dept.departmentName}
                      </td>

                      <td className="px-5 py-4 text-emerald-600 font-semibold">
                        {Number(dept.grosssalary).toLocaleString()} RWF
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">

                          <Link
                            to={`/update-department/${dept._id}`}
                            className="p-2 rounded-lg bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition"
                          >
                            <Edit size={16} />
                          </Link>

                          <button
                            onClick={() => handleDelete(dept._id)}
                            className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition"
                          >
                            <Trash2 size={16} />
                          </button>

                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="4"
                      className="text-center py-12 text-emerald-500 text-sm"
                    >
                      No departments found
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

export default Department;