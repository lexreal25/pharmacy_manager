import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import "./AppLayout.css";

import { Outlet } from "react-router-dom";

const AppLayout = () => {
  return (
    <div className="main-container">
      <Sidebar />
      <div className="right">
        <Topbar />
       
       {/* Main Content Area */}
       <main className="dashboard-content">
        <Outlet />
       </main>
      </div>
    </div>
  );
};

export default AppLayout;
