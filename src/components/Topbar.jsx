import React from "react";
import { useLocation } from "react-router-dom";
import { Search, Bell, ChevronDown } from "lucide-react";
import NameComponent from "./NameComponent";

const Topbar = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  
  const initials = user.firstName.charAt(0) + user.lastName.charAt(0);

  const location = useLocation();

  const showSearch = location.pathname !== "/dashboard";

  return (
    <header className="sticky top-0 z-30 flex min-h-76px items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 py-3 shadow-sm sm:px-6">
      {/* Left Section */}
      <div className="flex min-w-0 items-center gap-4">
        <div className="hidden sm:block">
          <NameComponent />
        </div>

        {showSearch && (
          <div className="relative hidden md:block">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              placeholder="Search..."
              className="w-48 rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 lg:w-64"
            />
          </div>
        )}
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3">
        {/* Mobile Search */}
        {showSearch && (
          <button
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-blue-600 md:hidden"
            title="Search"
          >
            <Search size={21} />
          </button>
        )}

        {/* Notifications */}
        <button
          className="relative rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-blue-600"
          title="Notifications"
        >
          <Bell size={21} />

          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
        </button>

        {/* User Profile */}
        <button className="flex items-center gap-2 rounded-lg p-1.5 transition hover:bg-slate-100">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-cyan-400 text-xs font-bold text-white">
            {initials.toUpperCase()}
          </div>

          <div className="hidden text-left lg:block">
            <p className="text-sm font-semibold text-slate-700">
              {user.username}
            </p>

            <p className="text-xs text-slate-400">
              {user.role.toUpperCase()}
            </p>
          </div>

          <ChevronDown
            size={17}
            className="hidden text-slate-400 lg:block"
          />
        </button>
      </div>
    </header>
  );
};

export default Topbar;