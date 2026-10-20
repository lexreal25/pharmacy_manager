import React from "react";
import "./DashboardLayout.css";
import { Dashboard } from "./Dashboard.jsx";

export const DashboardLayout = () => {

 
  return (
    <div className="dashboard-layout">

      {/* DASHBOARD HEADER */}
      <div className="dashboard-header">
        <h1>Dashboard Overview</h1>
        <p>Quick insights into sales, inventory, expenses, and system activity.</p>
      </div>

      {/* report */}
      <Dashboard/>
    </div>
  );
};

export default DashboardLayout;
