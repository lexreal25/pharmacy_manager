import Customers from "../pages/CustomersPage/Customers";
import DashboardLayout from "../pages/Dashboard/DashboardLayout";
import InventoryPage from "../pages/InventoryPage/Inventory";
import SalesPage from "../pages/SalesPage/SalesPage";
import SuppliersPage from "../pages/SuppliersPage/SuppliersPage";
import Settings from "../pages/SettingPage/SettingsPage";
import Report from "../pages/Reports/Report";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import UsersPage from "../pages/UsersPage/Users";
import "./AppLayout.css";

import { Route, Routes } from "react-router-dom";
import Products from "../pages/ProductPage/ProductPage";
import Expenses from "../pages/Expenses/Expenses";

const AppLayout = () => {
  return (
    <div className="main-container">
      <Sidebar />
      <div className="right">
        <Topbar />
        <div className="dashboard-content">
          <Routes>
            <Route path="/" element={<DashboardLayout />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/inventory" element={<InventoryPage />} />
            <Route path="/sales" element={<SalesPage />} />
            <Route path="/products" element={<Products />} />
            <Route path="/report" element={<Report />} />
            <Route path="/expenses" element={<Expenses />} />
            <Route path="/suppliers" element={<SuppliersPage />} />
            <Route path="/users" element={<UsersPage  />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default AppLayout;
