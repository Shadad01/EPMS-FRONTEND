import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Building2,
  Wallet,
  Lock,
  Monitor,
  ArrowRight,
  Rocket,
} from "lucide-react";

function Home() {
  const features = [
    {
      icon: <Users size={20} strokeWidth={1.8} />,
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-700",
      title: "Employee Management",
      desc: "Add, update, and track employee records including position, contact information, and hire dates.",
    },
    {
      icon: <Building2 size={20} strokeWidth={1.8} />,
      iconBg: "bg-green-100",
      iconColor: "text-green-700",
      title: "Department Control",
      desc: "Organize employees into departments with assigned salaries and department codes.",
    },
    {
      icon: <Wallet size={20} strokeWidth={1.8} />,
      iconBg: "bg-teal-100",
      iconColor: "text-teal-700",
      title: "Salary Processing",
      desc: "Manage payroll, deductions, and calculate employee net salaries automatically.",
    },
    {
      icon: <LayoutDashboard size={20} strokeWidth={1.8} />,
      iconBg: "bg-lime-100",
      iconColor: "text-lime-700",
      title: "Live Dashboard",
      desc: "Monitor departments, employees, and payroll statistics in real time.",
    },
    {
      icon: <Lock size={20} strokeWidth={1.8} />,
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-700",
      title: "Secure Access",
      desc: "Protected authentication ensures only authorized users access sensitive data.",
    },
    {
      icon: <Monitor size={20} strokeWidth={1.8} />,
      iconBg: "bg-slate-100",
      iconColor: "text-slate-700",
      title: "Responsive Design",
      desc: "Beautiful and responsive interface that works across desktop and mobile devices.",
    },
  ];

  const stats = [
    { value: "248+", label: "Employees tracked" },
    { value: "12", label: "Departments" },
    { value: "4.2M", label: "RWF salary paid" },
    { value: "100%", label: "System uptime" },
  ];

  const miniCards = [
    {
      icon: <Users size={18} strokeWidth={1.8} />,
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-700",
      label: "Employees",
      value: "248",
    },
    {
      icon: <Building2 size={18} strokeWidth={1.8} />,
      iconBg: "bg-green-100",
      iconColor: "text-green-700",
      label: "Departments",
      value: "12",
    },
    {
      icon: <Wallet size={18} strokeWidth={1.8} />,
      iconBg: "bg-teal-100",
      iconColor: "text-teal-700",
      label: "Salary Paid",
      value: "4.2M RWF",
    },
  ];

  return (
    <div className="min-h-screen bg-emerald-50 text-gray-700">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-12 py-5 border-b border-emerald-100 bg-white">

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-sm">
            <span className="text-white font-bold text-sm">EP</span>
          </div>

          <div>
            <h1 className="text-lg font-bold text-emerald-900 tracking-wide">
              EPMS
            </h1>

            <p className="text-xs text-emerald-600">
              Employee Payroll Management System
            </p>
          </div>
        </div>

        <div className="flex items-center gap-7">

          <a
            href="#features"
            className="text-sm text-gray-600 hover:text-emerald-700 transition"
          >
            Features
          </a>

          <Link
            to="/department"
            className="text-sm text-gray-600 hover:text-emerald-700 transition"
          >
            Departments
          </Link>

          <Link
            to="/employee"
            className="text-sm text-gray-600 hover:text-emerald-700 transition"
          >
            Employees
          </Link>

          <Link
            to="/salary"
            className="text-sm text-gray-600 hover:text-emerald-700 transition"
          >
            Salaries
          </Link>

          <Link
            to="/dashboard"
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm px-4 py-2.5 rounded-xl transition shadow-sm"
          >
            <LayoutDashboard size={15} strokeWidth={1.8} />
            Dashboard
          </Link>

        </div>
      </nav>

      {/* Hero */}
      <section className="flex items-center justify-between px-12 py-24 gap-12">

        <div className="max-w-2xl">

          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 text-xs font-semibold px-4 py-2 rounded-full mb-6">
            <Rocket size={13} strokeWidth={1.8} />
            Modern Workforce Management
          </div>

          <h2 className="text-5xl font-bold text-emerald-950 leading-tight mb-6">
            Manage Employees,
            <br />
            Payroll & Departments
            <br />
            with <span className="text-emerald-600">EPMS</span>
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            A clean and modern management platform designed to simplify
            employee administration, payroll tracking, and department control
            for organizations of all sizes.
          </p>

          <div className="flex items-center gap-4">

            <Link
              to="/dashboard"
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-6 py-3 rounded-xl transition shadow-sm"
            >
              <LayoutDashboard size={16} strokeWidth={1.8} />
              Open Dashboard
            </Link>

            <Link
              to="/employee"
              className="flex items-center gap-2 border border-emerald-200 hover:border-emerald-400 bg-white text-gray-700 hover:text-emerald-700 text-sm px-5 py-3 rounded-xl transition"
            >
              View Employees
              <ArrowRight size={15} strokeWidth={1.8} />
            </Link>

          </div>
        </div>

        {/* Mini Cards */}
        <div className="flex flex-col gap-4">

          {miniCards.map((card, i) => (
            <div
              key={i}
              className="flex items-center gap-4 bg-white border border-emerald-100 rounded-2xl px-6 py-5 shadow-sm min-w-[250px]"
            >
              <div
                className={`w-11 h-11 ${card.iconBg} rounded-xl flex items-center justify-center ${card.iconColor}`}
              >
                {card.icon}
              </div>

              <div>
                <p className="text-sm text-gray-500">{card.label}</p>

                <p className="text-xl font-bold text-emerald-900 mt-0.5">
                  {card.value}
                </p>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="px-12 py-20 border-t border-emerald-100 bg-white"
      >

        <p className="text-sm font-semibold text-emerald-600 uppercase tracking-widest mb-2">
          Features
        </p>

        <h2 className="text-3xl font-bold text-emerald-950 mb-3">
          Everything your organization needs
        </h2>

        <p className="text-gray-600 mb-12 max-w-2xl">
          EPMS combines employee management, payroll processing, and department
          administration into one beautiful and easy-to-use platform.
        </p>

        <div className="grid grid-cols-3 gap-6">

          {features.map((feat, i) => (
            <div
              key={i}
              className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6 hover:shadow-md transition"
            >
              <div
                className={`w-11 h-11 ${feat.iconBg} rounded-xl flex items-center justify-center mb-5 ${feat.iconColor}`}
              >
                {feat.icon}
              </div>

              <h3 className="text-lg font-semibold text-emerald-900 mb-2">
                {feat.title}
              </h3>

              <p className="text-sm text-gray-600 leading-relaxed">
                {feat.desc}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* Stats */}
      <section className="px-12 py-20">

        <p className="text-sm font-semibold text-emerald-600 uppercase tracking-widest mb-2">
          Statistics
        </p>

        <h2 className="text-3xl font-bold text-emerald-950 mb-10">
          Trusted by growing teams
        </h2>

        <div className="grid grid-cols-4 gap-6">

          {stats.map((s, i) => (
            <div
              key={i}
              className="bg-white border border-emerald-100 rounded-2xl px-6 py-8 text-center shadow-sm"
            >
              <p className="text-4xl font-bold text-emerald-600 mb-2">
                {s.value}
              </p>

              <p className="text-sm text-gray-500">
                {s.label}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* CTA */}
      <section className="px-12 pb-20 flex justify-center">

        <div className="bg-white border border-emerald-100 rounded-3xl px-14 py-16 text-center max-w-3xl w-full shadow-sm">

          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 text-xs font-semibold px-4 py-2 rounded-full mb-6">
            <Rocket size={13} strokeWidth={1.8} />
            Get Started
          </div>

          <h2 className="text-3xl font-bold text-emerald-950 mb-4">
            Start managing your workforce smarter
          </h2>

          <p className="text-gray-600 text-base leading-relaxed mb-8 max-w-xl mx-auto">
            Open the dashboard to manage employees, departments, salaries,
            and payroll operations from one centralized platform.
          </p>

          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-7 py-3 rounded-xl transition shadow-sm"
          >
            <LayoutDashboard size={16} strokeWidth={1.8} />
            Go to Dashboard
          </Link>

        </div>
      </section>

      {/* Footer */}
      <footer className="flex items-center justify-between px-12 py-5 border-t border-emerald-100 bg-white">

        <p className="text-sm text-gray-500">
          © 2026 EPMS · Employee Payroll Management System
        </p>

        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full"></div>

          <span className="text-sm text-gray-500">
            All systems operational
          </span>
        </div>

      </footer>
    </div>
  );
}

export default Home;