import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Building2,
  Wallet,
  LogOut
} from "lucide-react";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const links = [
    { name: "Dashboard", path: "/dashboard", icon: <LayoutDashboard size={16} strokeWidth={1.5} /> },
    { name: "Department", path: "/department", icon: <Building2 size={16} strokeWidth={1.5} /> },
    { name: "Employee", path: "/employee", icon: <Users size={16} strokeWidth={1.5} /> },
    { name: "Salary", path: "/salary", icon: <Wallet size={16} strokeWidth={1.5} /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="w-full bg-white border-b border-gray-200 px-6 py-0 flex items-center justify-between h-16">

      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
          <span className="text-white font-semibold text-xs">SP</span>
        </div>
        <div>
          <h1 className="text-sm font-semibold text-gray-800 tracking-widest leading-none">
            SMARTPARK
          </h1>
          <p className="text-xs text-gray-400 leading-none mt-0.5">Enterprise Suite</p>
        </div>
      </div>

      {/* Nav Links */}
      <ul className="flex items-center h-full">
        {links.map((link, index) => {
          const isActive = location.pathname === link.path;
          return (
            <li key={index} className="h-full flex items-center">
              <Link
                to={link.path}
                className={`
                  relative h-full flex items-center gap-2 px-5 text-sm transition-all duration-150
                  ${isActive
                    ? "text-emerald-700 font-medium"
                    : "text-gray-500 hover:text-gray-800"
                  }
                `}
              >
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500 rounded-t-full" />
                )}
                <span className={isActive ? "text-emerald-600" : "text-gray-400"}>
                  {link.icon}
                </span>
                {link.name}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="flex items-center gap-2 px-4 py-1.5 rounded-md text-sm text-gray-500 border border-gray-200 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all duration-200"
      >
        <LogOut size={15} strokeWidth={1.5} />
        Log out
      </button>

    </nav>
  );
}