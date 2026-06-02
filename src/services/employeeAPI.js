// Mock API Service for Employee Management
// This can be replaced with real API endpoints

// For now, using localStorage as mock API
class EmployeeAPI {
  // Get all employees
  static async getEmployees() {
    try {
      const response = await fetch("http://localhost/EmployeeManagementSystem/backend/get_employees.php");
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch employees");
      }
      // Sync localStorage so the mock-based UI components stay up-to-date
      localStorage.setItem("employees", JSON.stringify(data));
      return data;
    } catch (error) {
      console.error("Error fetching employees:", error);
      // Fallback to local storage
      return JSON.parse(localStorage.getItem("employees") || "[]");
    }
  }

  // Get single employee
  static async getEmployeeById(id) {
    try {
      const employees = await this.getEmployees();
      const employee = employees.find((emp) => emp.employeeId === id);
      if (employee) {
        return employee;
      } else {
        throw new Error("Employee not found");
      }
    } catch (error) {
      console.error(`Error getting employee ${id}:`, error);
      throw error;
    }
  }

  // Create employee
  static async createEmployee(employeeData) {
    try {
      const response = await fetch("http://localhost/EmployeeManagementSystem/backend/addEmployee.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(employeeData),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Failed to create employee");
      }

      // Sync with localStorage so the mock-based UI remains in sync for other operations
      const employees = JSON.parse(
        localStorage.getItem("employees") || "[]"
      );
      employees.push(employeeData);
      localStorage.setItem("employees", JSON.stringify(employees));

      return employeeData;
    } catch (error) {
      console.error("Error creating employee:", error);
      throw error;
    }
  }

  // Update employee
  static async updateEmployee(id, employeeData) {
    try {
      const response = await fetch("http://localhost/EmployeeManagementSystem/backend/updateEmployee.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...employeeData, employeeId: id }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Failed to update employee");
      }

      // Sync with localStorage so the mock-based UI components stay up-to-date
      const employees = JSON.parse(
        localStorage.getItem("employees") || "[]"
      );
      const index = employees.findIndex((emp) => emp.employeeId === id);
      if (index !== -1) {
        employees[index] = { ...employees[index], ...employeeData };
        localStorage.setItem("employees", JSON.stringify(employees));
      }

      return employeeData;
    } catch (error) {
      console.error("Error updating employee:", error);
      throw error;
    }
  }

  // Delete employee (soft delete)
  static async deleteEmployee(id) {
    try {
      const response = await fetch("http://localhost/EmployeeManagementSystem/backend/deleteEmployee.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ employeeId: id }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Failed to delete employee");
      }

      // Sync with localStorage
      const employees = JSON.parse(
        localStorage.getItem("employees") || "[]"
      );
      const employee = employees.find((emp) => emp.employeeId === id);
      
      if (employee) {
        const deletedEmployees = JSON.parse(
          localStorage.getItem("deletedEmployees") || "[]"
        );
        deletedEmployees.push({
          ...employee,
          deletedAt: new Date().toISOString(),
        });

        const updatedEmployees = employees.filter((emp) => emp.employeeId !== id);

        localStorage.setItem("employees", JSON.stringify(updatedEmployees));
        localStorage.setItem("deletedEmployees", JSON.stringify(deletedEmployees));
      }

      return employee;
    } catch (error) {
      console.error("Error deleting employee:", error);
      throw error;
    }
  }

  // Restore employee from deleted
  static async restoreEmployee(id) {
    try {
      const response = await fetch("http://localhost/EmployeeManagementSystem/backend/restoreEmployee.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ employeeId: id }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Failed to restore employee");
      }

      // Sync with localStorage
      const deletedEmployees = JSON.parse(
        localStorage.getItem("deletedEmployees") || "[]"
      );
      const index = deletedEmployees.findIndex((emp) => emp.employeeId === id);

      if (index !== -1) {
        const employee = { ...deletedEmployees[index] };
        delete employee.deletedAt;

        const employees = JSON.parse(
          localStorage.getItem("employees") || "[]"
        );
        employees.push(employee);

        const updatedDeleted = deletedEmployees.filter((emp) => emp.employeeId !== id);

        localStorage.setItem("employees", JSON.stringify(employees));
        localStorage.setItem("deletedEmployees", JSON.stringify(updatedDeleted));
        return employee;
      }
    } catch (error) {
      console.error("Error restoring employee:", error);
      throw error;
    }
  }

  // Get deleted employees
  static async getDeletedEmployees() {
    try {
      const response = await fetch("http://localhost/EmployeeManagementSystem/backend/getDeletedEmployees.php");
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch deleted employees");
      }
      localStorage.setItem("deletedEmployees", JSON.stringify(data));
      return data;
    } catch (error) {
      console.error("Error fetching deleted employees:", error);
      return JSON.parse(localStorage.getItem("deletedEmployees") || "[]");
    }
  }

  // Bulk delete employees
  static async bulkDeleteEmployees(ids) {
    try {
      for (const id of ids) {
        await this.deleteEmployee(id);
      }
      return { deletedCount: ids.length };
    } catch (error) {
      console.error("Error bulk deleting employees:", error);
      throw error;
    }
  }

  // Approve employee registration
  static async approveEmployee(employeeId) {
    try {
      const response = await fetch("http://localhost/EmployeeManagementSystem/backend/approve_employee.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ employeeId }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Failed to approve employee");
      }
      return result;
    } catch (error) {
      console.error("Approve employee API error:", error);
      throw error;
    }
  }

  // Reject employee registration
  static async rejectEmployee(employeeId) {
    try {
      const response = await fetch("http://localhost/EmployeeManagementSystem/backend/reject_employee.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ employeeId }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Failed to reject employee");
      }
      return result;
    } catch (error) {
      console.error("Reject employee API error:", error);
      throw error;
    }
  }
}

export default EmployeeAPI;
