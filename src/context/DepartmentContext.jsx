import { createContext, useContext, useEffect, useState } from "react";
import DepartmentAPI from "../services/departmentAPI";

const DepartmentContext = createContext(null);

export function DepartmentProvider({ children }) {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadDepartments = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await DepartmentAPI.getDepartments();
      setDepartments(data);
    } catch (err) {
      setError(err.message);
      console.error("Failed to load departments:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const addDepartment = async (departmentName) => {
    try {
      setError(null);
      const newDept = await DepartmentAPI.createDepartment(departmentName);
      setDepartments((prev) => 
        [...prev, newDept].sort((a, b) => a.department_name.localeCompare(b.department_name))
      );
      return newDept;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateDepartment = async (id, departmentName) => {
    try {
      setError(null);
      const updated = await DepartmentAPI.updateDepartment(id, departmentName);
      setDepartments((prev) =>
        prev
          .map((d) => (d.id === id ? { ...d, department_name: departmentName } : d))
          .sort((a, b) => a.department_name.localeCompare(b.department_name))
      );
      return updated;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteDepartment = async (id) => {
    try {
      setError(null);
      await DepartmentAPI.deleteDepartment(id);
      setDepartments((prev) => prev.filter((d) => d.id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  return (
    <DepartmentContext.Provider
      value={{
        departments,
        loading,
        error,
        addDepartment,
        updateDepartment,
        deleteDepartment,
        loadDepartments,
      }}
    >
      {children}
    </DepartmentContext.Provider>
  );
}

export function useDepartments() {
  const ctx = useContext(DepartmentContext);
  if (!ctx) {
    throw new Error("useDepartments must be used within DepartmentProvider");
  }
  return ctx;
}
