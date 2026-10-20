import React from "react";
import { NavLink } from "react-router-dom";

import DashboardIcon from "@mui/icons-material/Dashboard";
import InventoryIcon from "@mui/icons-material/Inventory";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PeopleIcon from "@mui/icons-material/People";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import BarChartIcon from "@mui/icons-material/BarChart";
import SettingsIcon from "@mui/icons-material/Settings";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import MoneyOffIcon from "@mui/icons-material/MoneyOff";
import GroupIcon from "@mui/icons-material/Group";

const navigationItems = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: DashboardIcon,
  },
  {
    name: "Inventory",
    path: "/inventory",
    icon: InventoryIcon,
  },
  {
    name: "Products",
    path: "/products",
    icon: Inventory2Icon,
  },
  {
    name: "Sales",
    path: "/sales",
    icon: ShoppingCartIcon,
  },
  {
    name: "Expenses",
    path: "/expenses",
    icon: MoneyOffIcon,
  },
  {
    name: "Customers",
    path: "/customers",
    icon: PeopleIcon,
  },
  {
    name: "Suppliers",
    path: "/suppliers",
    icon: LocalShippingIcon,
  },
  {
    name: "Users",
    path: "/users",
    icon: GroupIcon,
  },
  {
    name: "Reports",
    path: "/report",
    icon: BarChartIcon,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: SettingsIcon,
  },
];

export const Navigation = ({ isCollapsed }) => {
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  const isAdmin = user?.role === "admin";
  return (
    <nav className="space-y-2">
      {navigationItems
        .filter((item) => {
          if (
            !isAdmin &&
            (item.path === "/users" ||
              item.path === "/report" ||
              item.path === "/settings" ||
              item.path === "/expenses" ||
              item.path === "/suppliers" ||
              item.path === "/inventory" ||
              item.path === "/products" 
            )
              
          ) {
            return false;
          }
          return true;
        })
        .map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              title={isCollapsed ? item.name : ""}
              className={({ isActive }) =>
                `
              flex items-center rounded-lg px-3 py-3 text-sm
              transition-all duration-200
              ${
                isActive
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-slate-300 hover:bg-blue-600/30 hover:text-white"
              }
              ${isCollapsed ? "justify-center" : "gap-3"}
              `
              }
            >
              <Icon fontSize="small" />

              {!isCollapsed && <span>{item.name}</span>}
            </NavLink>
          );
        })}
    </nav>
  );
};
