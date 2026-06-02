import { Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Employees from "../pages/Employees";
import DeletedEmployees from "../pages/DeletedEmployees";
import Departments from "../pages/Departments";
import EmployeeRegister from "../pages/EmployeeRegister";
import EmployeeDashboard from "../pages/EmployeeDashboard";
import AssignTask from "../pages/AssignTask";

import ProtectedRoute from "../components/ProtectedRoute";

function AppRoutes() {
  return (
    <Routes>

      {/* Login */}
      <Route
        path="/"
        element={<Login />}
      />

      {/* Employee Registration */}
      <Route
        path="/register"
        element={<EmployeeRegister />}
      />

      {/* Admin Dashboard */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* Employees */}
      <Route
        path="/employees"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <Employees />
          </ProtectedRoute>
        }
      />

      {/* Departments */}
      <Route
        path="/departments"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <Departments />
          </ProtectedRoute>
        }
      />

      {/* Assign Task */}
      <Route
        path="/assign-task"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AssignTask />
          </ProtectedRoute>
        }
      />



      {/* Deleted Employee */}
      <Route
        path="/deleted-employees"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <DeletedEmployees />
          </ProtectedRoute>
        }
      />

      {/* Employee Dashboard */}
      <Route
        path="/employee-dashboard"
        element={
          <ProtectedRoute allowedRoles={["employee"]}>
            <EmployeeDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default AppRoutes;