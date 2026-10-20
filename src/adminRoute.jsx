import { Navigate, Outlet, useLocation } from "react-router-dom";
import { getCurrentUser } from "./api/authApi";

export const AdminRoute = () => {
  const location = useLocation();
  const user = getCurrentUser();

  if (!user?.role) {
    return <Navigate to="/login" replace />;
  }
  try {
    if (user.role !== "admin") {
      return <Navigate to="/login" replace state={{ from: location }} />;
    }
    return <Outlet />;
  } catch {
    localStorage.removeItem("user");
    return <Navigate to="/login" replace />;
  }
};
