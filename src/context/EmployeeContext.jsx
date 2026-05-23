/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";
import EmployeeAPI from "../services/employeeAPI";

const EmployeeContext = createContext(null);

export function EmployeeProvider({ children }) {
  const [employees, setEmployees] = useState([]);
  const [deletedEmployees, setDeletedEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadEmployees = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await EmployeeAPI.getEmployees();
      setEmployees(data);
    } catch (err) {
      setError(err.message);
      console.error("Failed to load employees:", err);
    } finally {
      setLoading(false);
    }
  };

  const loadDeletedEmployees = async () => {
    try {
      const data = await EmployeeAPI.getDeletedEmployees();
      setDeletedEmployees(data);
    } catch (err) {
      console.error("Failed to load deleted employees:", err);
    }
  };

  // Load employees on mount
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadEmployees();
    loadDeletedEmployees();
  }, []);

  const addEmployee = async (emp) => {
    try {
      setError(null);
      await EmployeeAPI.createEmployee(emp);
      setEmployees((prev) => [...prev, emp]);
      return emp;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateEmployee = async (emp) => {
    try {
      setError(null);
      await EmployeeAPI.updateEmployee(emp.employeeId, emp);
      setEmployees((prev) =>
        prev.map((e) => (e.employeeId === emp.employeeId ? emp : e))
      );
      return emp;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteEmployee = async (id) => {
    try {
      setError(null);
      await EmployeeAPI.deleteEmployee(id);
      
      // Get the deleted employee
      const deleted = employees.find((e) => e.employeeId === id);
      
      // Remove from active
      setEmployees((prev) => prev.filter((e) => e.employeeId !== id));
      
      // Add to deleted
      if (deleted) {
        setDeletedEmployees((prev) => [
          ...prev,
          { ...deleted, deletedAt: new Date().toISOString() },
        ]);
      }
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const restoreEmployee = async (id) => {
    try {
      setError(null);
      await EmployeeAPI.restoreEmployee(id);
      
      // Get the restored employee
      const restored = deletedEmployees.find((e) => e.employeeId === id);
      
      if (restored) {
        // eslint-disable-next-line no-unused-vars
        const { deletedAt, ...cleanEmployee } = restored;
        setEmployees((prev) => [...prev, cleanEmployee]);
      }
      
      // Remove from deleted
      setDeletedEmployees((prev) =>
        prev.filter((e) => e.employeeId !== id)
      );
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const getEmployeeById = (id) => employees.find((e) => e.employeeId === id);

  return (
    <EmployeeContext.Provider
      value={{
        employees,
        deletedEmployees,
        loading,
        error,
        addEmployee,
        updateEmployee,
        deleteEmployee,
        restoreEmployee,
        getEmployeeById,
        loadEmployees,
        loadDeletedEmployees,
      }}
    >
      {children}
    </EmployeeContext.Provider>
  );
}

export function useEmployees() {
  const ctx = useContext(EmployeeContext);
  if (!ctx) throw new Error("useEmployees must be used within EmployeeProvider");
  return ctx;
}
