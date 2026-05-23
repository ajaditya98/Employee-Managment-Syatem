// Mock API Service for Employee Management
// This can be replaced with real API endpoints

// For now, using localStorage as mock API
class EmployeeAPI {
  // Get all employees
  static async getEmployees() {
    return new Promise((resolve) => {
      setTimeout(() => {
        const employees = JSON.parse(
          localStorage.getItem("employees") || "[]"
        );
        resolve(employees);
      }, 300); // Simulate network delay
    });
  }

  // Get single employee
  static async getEmployeeById(id) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const employees = JSON.parse(
          localStorage.getItem("employees") || "[]"
        );
        const employee = employees.find(
          (emp) => emp.employeeId === id
        );
        if (employee) {
          resolve(employee);
        } else {
          reject(new Error("Employee not found"));
        }
      }, 300);
    });
  }

  // Create employee
  static async createEmployee(employeeData) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const employees = JSON.parse(
          localStorage.getItem("employees") || "[]"
        );

        // Check for duplicate email
        if (
          employees.some((emp) => emp.email === employeeData.email)
        ) {
          reject(new Error("Email already exists"));
          return;
        }

        // Check for duplicate employee ID
        if (
          employees.some(
            (emp) => emp.employeeId === employeeData.employeeId
          )
        ) {
          reject(new Error("Employee ID already exists"));
          return;
        }

        employees.push(employeeData);
        localStorage.setItem("employees", JSON.stringify(employees));
        resolve(employeeData);
      }, 300);
    });
  }

  // Update employee
  static async updateEmployee(id, employeeData) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const employees = JSON.parse(
          localStorage.getItem("employees") || "[]"
        );
        const index = employees.findIndex(
          (emp) => emp.employeeId === id
        );

        if (index === -1) {
          reject(new Error("Employee not found"));
          return;
        }

        // Check if email is being changed and if new email already exists
        if (
          employeeData.email !== employees[index].email &&
          employees.some((emp) => emp.email === employeeData.email)
        ) {
          reject(new Error("Email already exists"));
          return;
        }

        employees[index] = { ...employees[index], ...employeeData };
        localStorage.setItem("employees", JSON.stringify(employees));
        resolve(employees[index]);
      }, 300);
    });
  }

  // Delete employee (soft delete)
  static async deleteEmployee(id) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const employees = JSON.parse(
          localStorage.getItem("employees") || "[]"
        );
        const employee = employees.find(
          (emp) => emp.employeeId === id
        );

        if (!employee) {
          reject(new Error("Employee not found"));
          return;
        }

        // Move to deleted employees
        const deletedEmployees = JSON.parse(
          localStorage.getItem("deletedEmployees") || "[]"
        );
        deletedEmployees.push({
          ...employee,
          deletedAt: new Date().toISOString(),
        });

        // Remove from active employees
        const updatedEmployees = employees.filter(
          (emp) => emp.employeeId !== id
        );

        localStorage.setItem(
          "employees",
          JSON.stringify(updatedEmployees)
        );
        localStorage.setItem(
          "deletedEmployees",
          JSON.stringify(deletedEmployees)
        );
        resolve(employee);
      }, 300);
    });
  }

  // Restore employee from deleted
  static async restoreEmployee(id) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const deletedEmployees = JSON.parse(
          localStorage.getItem("deletedEmployees") || "[]"
        );
        const index = deletedEmployees.findIndex(
          (emp) => emp.employeeId === id
        );

        if (index === -1) {
          reject(new Error("Deleted employee not found"));
          return;
        }

        const employee = { ...deletedEmployees[index] };
        delete employee.deletedAt;

        // Add back to active employees
        const employees = JSON.parse(
          localStorage.getItem("employees") || "[]"
        );
        employees.push(employee);

        // Remove from deleted
        const updatedDeleted = deletedEmployees.filter(
          (emp) => emp.employeeId !== id
        );

        localStorage.setItem("employees", JSON.stringify(employees));
        localStorage.setItem(
          "deletedEmployees",
          JSON.stringify(updatedDeleted)
        );
        resolve(employee);
      }, 300);
    });
  }

  // Get deleted employees
  static async getDeletedEmployees() {
    return new Promise((resolve) => {
      setTimeout(() => {
        const deletedEmployees = JSON.parse(
          localStorage.getItem("deletedEmployees") || "[]"
        );
        resolve(deletedEmployees);
      }, 300);
    });
  }

  // Bulk delete employees
  static async bulkDeleteEmployees(ids) {
    return new Promise((resolve, reject) => {
      setTimeout(async () => {
        try {
          for (const id of ids) {
            await this.deleteEmployee(id);
          }
          resolve({ deletedCount: ids.length });
        } catch (error) {
          reject(error);
        }
      }, 300);
    });
  }
}

export default EmployeeAPI;
