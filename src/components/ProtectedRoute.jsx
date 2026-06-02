import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function ProtectedRoute({ children, allowedRoles }) {
  const { isAuthenticated, userRole, logoutUser } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/" />;
  }

  if (allowedRoles && !allowedRoles.includes(userRole)) {
    if (userRole === "employee") {
      return <Navigate to="/employee-dashboard" />;
    } else if (userRole === "admin") {
      return <Navigate to="/dashboard" />;
    } else {
      // Force logout on invalid/empty role to break redirect loops
      logoutUser();
      return <Navigate to="/" />;
    }
  }

  return children;
}

export default ProtectedRoute;