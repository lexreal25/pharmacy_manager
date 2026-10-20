import React, { useState } from "react";
import { Menu, X, LogOut } from "lucide-react";
import { Navigation } from "../pages/Navigation/Navigation.jsx";
import { useNavigate } from "react-router";
import { logOutUser } from "../api/authApi.js";

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const navigate = useNavigate();

  //Function to handle logout
  const handleLogout = async (e) => {
    e.preventDefault();
    try {
      await logOutUser();
      navigate("/login", { replace: true });
    } catch (error) {
      console.log("Logout failed!", error.message);
    }
  };
  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="fixed left-4 top-4 z-50 rounded-lg bg-blue-600 p-2 text-white shadow-lg md:hidden"
      >
        {isCollapsed ? <Menu size={22} /> : <X size={22} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`
          fixed left-0 top-0 z-40 flex h-screen flex-col
          bg-[#061b35] text-white shadow-xl transition-all duration-300
          md:relative md:translate-x-0
          ${isCollapsed ? "w-20" : "w-64"}
        `}
      >
        {/* Business Branding */}
        <div className="border-b border-white/10 px-3 py-6 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-cyan-400 to-blue-600 text-lg font-extrabold shadow-lg">
            EMS
          </div>

          {!isCollapsed && (
            <>
              <h1 className="text-xl font-bold text-white">Easy</h1>

              <h3 className="text-sm font-semibold text-cyan-400">
                Management System
              </h3>

              <p className="mt-2 text-xs italic text-slate-400">
                Smarter Business Management
              </p>
            </>
          )}
        </div>

        {/* Desktop Collapse Button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-24 hidden rounded-full bg-blue-600 p-1.5 text-white shadow-md hover:bg-blue-700 md:block"
          title="Toggle sidebar"
        >
          {isCollapsed ? <Menu size={16} /> : <X size={16} />}
        </button>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-3 py-5">
          <Navigation isCollapsed={isCollapsed} />
        </div>

        {/* Logout */}
        <div className="border-t border-white/10 p-3">
          <button
            onClick={handleLogout}
            className={`
              flex w-full items-center rounded-lg px-3 py-3
              text-sm text-slate-300 transition hover:bg-red-500/20
              hover:text-red-400 cursor-pointer
              ${isCollapsed ? "justify-center" : "gap-3"}
            `}
          >
            <LogOut size={20} />

            {!isCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
