// src/routes/ProtectedRoute.jsx
import { Navigate, Outlet } from "react-router-dom"; // <-- 1. Import Outlet
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = () => {
  // <-- 2. Remove 'children' from props
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // 3. Render <Outlet /> to show the nested route (Dashboard)
  //    or redirect to /login
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
