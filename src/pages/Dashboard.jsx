import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import {
  Users,
  Building2,
  Wallet,
  BadgeDollarSign,
  TrendingUp,
  Briefcase
} from "lucide-react";
import { getEmployees } from "../api/employeeApi";
import { getDepartments } from "../api/departmentApi";
import { getSalaries } from "../api/salaryApi";

function Dashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    employees: 0,
    departments: 0,
    salaries: 0,
    totalNetSalary: 0
  });

  const [recentEmployees, setRecentEmployees] = useState([]);

  const fetchDashboardData = async () => {
    try {
      const employeeRes = await getEmployees();
      const departmentRes = await getDepartments();
      const salaryRes = await getSalaries();

      const employees = employeeRes.data;
      const departments = departmentRes.data;
      const salaries = salaryRes.data;

      const totalNetSalary = salaries.reduce(
        (total, item) => total + Number(item.netSalary || 0),
        0
      );

      setStats({
        employees: employees.length,
        departments: departments.length,
        salaries: salaries.length,
        totalNetSalary
      });

      setRecentEmployees(employees.slice(0, 5));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const statCards = [
    {
      label: "Total Employees",
      value: stats.employees,
      icon: <Users size={22} strokeWidth={1.5} />,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-500",
      valueColor: "text-gray-800"
    },
    {
      label: "Departments",
      value: stats.departments,
      icon: <Building2 size={22} strokeWidth={1.5} />,
      iconBg: "bg-purple-50",
      iconColor: "text-purple-500",
      valueColor: "text-gray-800"
    },
    {
      label: "Salary Records",
      value: stats.salaries,
      icon: <Wallet size={22} strokeWidth={1.5} />,
      iconBg: "bg-orange-50",
      iconColor: "text-orange-500",
      valueColor: "text-gray-800"
    },
    {
      label: "Total Net Salary",
      value: `${stats.totalNetSalary.toLocaleString()} RWF`,
      icon: <BadgeDollarSign size={22} strokeWidth={1.5} />,
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
      valueColor: "text-emerald-600"
    }
  ];

  const overviewItems = [
    {
      label: "Employees",
      value: stats.employees,
      icon: <Users size={17} strokeWidth={1.5} />,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-500"
    },
    {
      label: "Departments",
      value: stats.departments,
      icon: <Briefcase size={17} strokeWidth={1.5} />,
      iconBg: "bg-purple-50",
      iconColor: "text-purple-500"
    },
    {
      label: "Salary Records",
      value: stats.salaries,
      icon: <Wallet size={17} strokeWidth={1.5} />,
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600"
    }
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">

      <Sidebar />

      <div className="flex-1 p-8 overflow-auto">

        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-gray-800 tracking-wide">
              SMARTPARK Dashboard
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              Welcome back — Employee Management System
            </p>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {statCards.map((card, i) => (
            <div
              key={i}
              className="bg-white border border-gray-200 rounded-xl p-5 flex items-center justify-between shadow-sm"
            >
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide font-medium">
                  {card.label}
                </p>
                <h2 className={`text-2xl font-bold mt-2 ${card.valueColor}`}>
                  {card.value}
                </h2>
              </div>
              <div className={`${card.iconBg} p-3 rounded-lg ${card.iconColor}`}>
                {card.icon}
              </div>
            </div>
          ))}
        </div>

        {/* Second Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-6">

          {/* Recent Employees Table */}
          <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
              <div className="w-7 h-7 bg-blue-50 rounded-lg flex items-center justify-center">
                <Users size={14} className="text-blue-500" strokeWidth={1.5} />
              </div>
              <h2 className="text-sm font-semibold text-gray-700">Recent Employees</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider font-medium">Employee</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider font-medium">Position</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider font-medium">Department</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {recentEmployees.length > 0 ? (
                    recentEmployees.map((emp) => (
                      <tr key={emp._id} className="hover:bg-gray-50 transition-colors duration-100">
                        <td className="px-6 py-3.5">
                          <p className="text-gray-800 font-medium text-sm">{emp.firstName} {emp.lastName}</p>
                          <p className="text-gray-400 text-xs mt-0.5">{emp.employeeNumber}</p>
                        </td>
                        <td className="px-6 py-3.5 text-gray-500 text-sm">{emp.position || "—"}</td>
                        <td className="px-6 py-3.5">
                          <span className="bg-emerald-50 text-emerald-700 text-xs px-2.5 py-1 rounded-full">
                            {emp.department?.departmentName || "N/A"}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" className="text-center py-8 text-gray-400 text-sm">No employees found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Overview */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
              <div className="w-7 h-7 bg-emerald-50 rounded-lg flex items-center justify-center">
                <TrendingUp size={14} className="text-emerald-600" strokeWidth={1.5} />
              </div>
              <h2 className="text-sm font-semibold text-gray-700">Quick Overview</h2>
            </div>
            <div className="p-5 space-y-3">
              {overviewItems.map((item, i) => (
                <div key={i} className="flex items-center justify-between bg-gray-50 px-4 py-3.5 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`${item.iconBg} p-2 rounded-lg ${item.iconColor}`}>{item.icon}</div>
                    <span className="text-gray-600 text-sm">{item.label}</span>
                  </div>
                  <span className="text-gray-800 font-semibold text-sm">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;