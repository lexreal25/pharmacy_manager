import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { verifyTokenApi } from "../api/authApi";

export const ProtectedRoute = () => {
  const location = useLocation();

  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    let active = true;

    const verifyAuthentication = async () => {
      try {
        const response = await verifyTokenApi();

        if (active) {
          setAuthenticated(response.success === true);
        }
      } catch (error) {
        if (active) {
          console.error("Authentication failed:", error);
          setAuthenticated(false);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    verifyAuthentication();

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!authenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
};
