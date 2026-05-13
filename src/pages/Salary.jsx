import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { Link } from "react-router-dom";
import { Edit, Trash2, Wallet, Plus } from "lucide-react";
import { getSalaries, deleteSalary } from "../api/salaryApi";

function Salary() {
  const [salaries, setSalaries] = useState([]);

  const fetchSalaries = async () => {
    try {
      const res = await getSalaries();
      setSalaries(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this salary?"))
      return;

    try {
      await deleteSalary(id);
      fetchSalaries();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchSalaries();
  }, []);

  return (
    <div className="flex min-h-screen bg-emerald-50">

      <Sidebar />

      <div className="flex-1 p-8 overflow-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-sm">
              <Wallet size={18} className="text-white" strokeWidth={1.8} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-emerald-900">
                Salaries
              </h1>

              <p className="text-sm text-emerald-600">
                {salaries.length} total records
              </p>
            </div>
          </div>

          <Link
            to="/add-salary"
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm px-4 py-2.5 rounded-lg transition-all duration-200 shadow-sm"
          >
            <Plus size={16} strokeWidth={1.8} />
            Add Salary
          </Link>

        </div>

        {/* Table */}
        <div className="bg-white border border-emerald-100 rounded-2xl shadow-sm overflow-hidden">

          <div className="overflow-x-auto">
            <table className="w-full text-sm">

              <thead className="bg-emerald-100">
                <tr>
                  <th className="px-5 py-4 text-left text-xs text-emerald-700 uppercase tracking-wider font-semibold">
                    Employee
                  </th>

                  <th className="px-5 py-4 text-left text-xs text-emerald-700 uppercase tracking-wider font-semibold">
                    Gross Salary
                  </th>

                  <th className="px-5 py-4 text-left text-xs text-emerald-700 uppercase tracking-wider font-semibold">
                    Total Deduction
                  </th>

                  <th className="px-5 py-4 text-left text-xs text-emerald-700 uppercase tracking-wider font-semibold">
                    Net Salary
                  </th>

                  <th className="px-5 py-4 text-left text-xs text-emerald-700 uppercase tracking-wider font-semibold">
                    Month
                  </th>

                  <th className="px-5 py-4 text-left text-xs text-emerald-700 uppercase tracking-wider font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-emerald-100">
                {salaries.length > 0 ? (
                  salaries.map((salary) => (
                    <tr
                      key={salary._id}
                      className="hover:bg-emerald-50 transition duration-150"
                    >
                      <td className="px-5 py-4 text-gray-700 font-semibold">
                        {salary.employee
                          ? `${salary.employee.firstName} ${salary.employee.lastName}`
                          : "No Employee"}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {Number(salary.grossSalary).toLocaleString()} RWF
                      </td>

                      <td className="px-5 py-4">
                        <span className="text-red-500 font-medium">
                          - {Number(salary.totalDeduction).toLocaleString()} RWF
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span className="text-emerald-600 font-bold">
                          {Number(salary.netSalary).toLocaleString()} RWF
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span className="bg-emerald-100 text-emerald-700 text-xs px-3 py-1 rounded-full font-semibold">
                          {salary.month}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">

                          <Link
                            to={`/update-salary/${salary._id}`}
                            className="p-2 rounded-lg bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition"
                          >
                            <Edit size={16} />
                          </Link>

                          <button
                            onClick={() => handleDelete(salary._id)}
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
                      colSpan="6"
                      className="text-center py-12 text-emerald-500 text-sm"
                    >
                      No salaries found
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

export default Salary;