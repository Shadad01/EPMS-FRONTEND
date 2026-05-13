import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Building2,
  Wallet,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { useState, useEffect } from "react";

function Sidebar() {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) {
        setIsCollapsed(true);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const menu = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <LayoutDashboard size={20} strokeWidth={1.5} />,
      badge: null
    },
    {
      name: "Employee",
      path: "/employee",
      icon: <Users size={20} strokeWidth={1.5} />,
      badge: "12"
    },
    {
      name: "Department",
      path: "/department",
      icon: <Building2 size={20} strokeWidth={1.5} />,
      badge: null
    },
    {
      name: "Salary",
      path: "/salary",
      icon: <Wallet size={20} strokeWidth={1.5} />,
      badge: null
    }
  ];

  return (
    <div
      className={`${
        isCollapsed ? 'w-16' : 'w-60'
      } h-screen bg-white text-gray-600 border-r border-gray-200 transition-all duration-300 ease-in-out flex flex-col relative`}
    >
      {/* Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-20 bg-white border border-gray-200 rounded-full p-1 shadow-sm hover:bg-gray-50 transition-all duration-200 z-10"
      >
        {isCollapsed ? (
          <ChevronRight size={14} className="text-gray-400" />
        ) : (
          <ChevronLeft size={14} className="text-gray-400" />
        )}
      </button>

      {/* Logo Section */}
      <div className={`px-4 pt-6 pb-5 border-b border-gray-100 ${isCollapsed ? 'flex justify-center' : ''}`}>
        {!isCollapsed ? (
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-white font-medium text-sm">SP</span>
            </div>
            <div>
              <h1 className="text-sm font-medium text-gray-800 tracking-widest">
                SMARTPARK
              </h1>
              <p className="text-xs text-gray-400 mt-0.5">Enterprise Suite</p>
            </div>
            <div className="ml-auto w-2 h-2 bg-emerald-500 rounded-full flex-shrink-0"></div>
          </div>
        ) : (
          <div className="w-9 h-9 bg-emerald-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-medium text-sm">SP</span>
          </div>
        )}
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {!isCollapsed && (
          <p className="text-xs text-gray-400 tracking-widest font-medium px-2 mb-3">
            NAVIGATION
          </p>
        )}

        {menu.map((item, index) => {
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={index}
              to={item.path}
              className={`
                group relative flex items-center gap-3 px-3 py-2.5 rounded-md
                transition-all duration-150 ease-in-out
                ${isActive
                  ? 'bg-emerald-50 text-emerald-700 border-l-2 border-emerald-500'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                }
                ${isCollapsed ? 'justify-center' : ''}
              `}
              title={isCollapsed ? item.name : ""}
            >
              {/* Icon */}
              <div className={`
                flex-shrink-0
                ${isActive ? 'text-emerald-600' : 'text-gray-400 group-hover:text-gray-600'}
                transition-colors duration-150
              `}>
                {item.icon}
              </div>

              {/* Label */}
              {!isCollapsed && (
                <span className="text-sm flex-1">
                  {item.name}
                </span>
              )}

              {/* Badge */}
              {item.badge && !isCollapsed && (
                <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}

              {/* Collapsed badge dot */}
              {item.badge && isCollapsed && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full border border-white"></span>
              )}

              {/* Tooltip */}
              {isCollapsed && (
                <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-white border border-gray-200 text-gray-700 text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none whitespace-nowrap z-20 shadow-md">
                  {item.name}
                  {item.badge && (
                    <span className="ml-1.5 text-emerald-600">({item.badge})</span>
                  )}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className={`px-4 py-3 border-t border-gray-100 ${isCollapsed ? 'flex justify-center' : 'flex items-center justify-between'}`}>
        {!isCollapsed ? (
          <>
            <p className="text-xs text-gray-400">© 2024 SMARTPARK</p>
            <p className="text-xs text-gray-400">v2.0.0</p>
          </>
        ) : (
          <p className="text-xs text-gray-400">v2</p>
        )}
      </div>
    </div>
  );
}

export default Sidebar;