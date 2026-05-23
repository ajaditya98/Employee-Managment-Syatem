// import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";
import "./index.css";

import App from "./App";
import AuthProvider from "./context/AuthContext";
import { EmployeeProvider } from "./context/EmployeeContext";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <BrowserRouter>
    <AuthProvider>
      <EmployeeProvider>
        <App />

        <ToastContainer position="top-right" autoClose={2000} />
      </EmployeeProvider>
    </AuthProvider>
  </BrowserRouter>
);