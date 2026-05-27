// import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";
import "./index.css";

import App from "./App";
import AuthProvider from "./context/AuthContext";
import { EmployeeProvider } from "./context/EmployeeContext";
import { DepartmentProvider } from "./context/DepartmentContext";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <BrowserRouter>
    <AuthProvider>
      <DepartmentProvider>
        <EmployeeProvider>
          <App />

          <ToastContainer position="top-right" autoClose={2000} />
        </EmployeeProvider>
      </DepartmentProvider>
    </AuthProvider>
  </BrowserRouter>
);