
import {
  LayoutDashboard,
  BriefcaseBusiness,
  CalendarDays,
  Settings,
  LogOut,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const menuItems = [
  { label: "Dashboard", path: "/", icon: LayoutDashboard },
  { label: "Applications", path: "/applications", icon: BriefcaseBusiness },
  { label: "Interviews", path: "/interviews", icon: CalendarDays },
];

function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const userName = user?.name || "JobTrack User";
  const userEmail = user?.email || "Personal Workspace";
  const initial = userName.charAt(0).toUpperCase();

  return (
    <aside className="w-64 min-h-screen bg-[#171A2B] text-white flex flex-col p-5">
      <h1 className="text-2xl font-bold mb-10">
        Job<span className="text-violet-400">Track</span>
      </h1>

      <p className="text-xs uppercase tracking-wider text-gray-400 mb-4">
        Workspace
      </p>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-lg transition ${
                  isActive
                    ? "bg-violet-600 text-white"
                    : "text-gray-300 hover:bg-white/10"
                }`
              }
            >
              <Icon size={19} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto space-y-3">
        <div className="flex items-center gap-3 p-3 text-gray-300">
          <Settings size={19} />
          Settings
        </div>

        <div className="border-t border-gray-700 pt-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-violet-600 flex items-center justify-center font-semibold">
            {initial}
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium truncate">{userName}</p>
            <p className="text-xs text-gray-400 truncate">{userEmail}</p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            title="Logout"
            aria-label="Logout"
            className="text-gray-400 hover:text-red-400 transition"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
