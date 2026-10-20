import "./App.css";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import "./index.css";

import { ProtectedRoute } from "./components/ProtectedRoute";

import AppLayout from "./components/AppLayout";
import DashboardLayout from "./pages/Dashboard/DashboardLayout";
import Customers from "./pages/CustomersPage/Customers";
import InventoryPage from "./pages/InventoryPage/Inventory";
import Products from "./pages/ProductPage/ProductPage";
import { Sales } from "./pages/SalesPage/SalesPage";
import Expenses from "./pages/Expenses/Expenses";
import { Suppliers } from "./pages/SuppliersPage/SuppliersPage";
import { Report } from "./pages/Reports/Report";
import { Settings } from "./pages/SettingPage/SettingsPage";
import { Login } from "./pages/LoginPage/Login";
import { Users } from "./pages/UsersPage/Users";
import { AdminRoute } from "./adminRoute";

// Pages

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<AppLayout />}>
            {/* Default Route */}
            <Route index element={<Navigate to="/dashboard" replace />} />

            {/* Application Pages */}
            <Route path="dashboard" element={<DashboardLayout />} />

            <Route path="customers" element={<Customers />} />

            <Route path="sales" element={<Sales />} />

            {/*Admin Procted Route*/}
            <Route element={<AdminRoute />}>
              <Route path="users" element={<Users />} />

              <Route path="report" element={<Report />} />

              <Route path="settings" element={<Settings />} />

              <Route path="expenses" element={<Expenses />} />
              <Route path="inventory" element={<InventoryPage />} />

              <Route path="products" element={<Products />} />

              <Route path="suppliers" element={<Suppliers />} />
            </Route>
          </Route>
        </Route>

        {/* Unknown Routes */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
