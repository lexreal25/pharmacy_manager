
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { verifyTokenApi } from "./api/authApi";

const allowedRoles = ["admin","manager"];

export const AdminRoute = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState(null);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    let active = true;

    const verifyUser = async () => {
      try {
        const response = await verifyTokenApi();

        if (!active) return;

        setAuthenticated(response.success === true);
        setRole(response.user?.role ?? null);
      } catch (error) {
        if (!active) return;

        console.error("AdminRoute verification failed:", error);
        setAuthenticated(false);
        setRole(null);
      } finally {
        if (active) setLoading(false);
      }
    };

    verifyUser();

    return () => {
      active = false;
    };
  }, []);

  if (loading) return <div>Verifying access...</div>;

  if (!authenticated || !role) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  if (!allowedRoles.includes(role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};
