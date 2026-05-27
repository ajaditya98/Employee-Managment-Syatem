class DepartmentAPI {
  // Get all departments
  static async getDepartments() {
    try {
      const response = await fetch("http://localhost/EmployeeManagementSystem/backend/getDepartments.php");
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch departments");
      }
      return data;
    } catch (error) {
      console.error("Error fetching departments:", error);
      throw error;
    }
  }

  // Create department
  static async createDepartment(departmentName) {
    try {
      const response = await fetch("http://localhost/EmployeeManagementSystem/backend/addDepartment.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ department_name: departmentName }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to create department");
      }
      return data.department;
    } catch (error) {
      console.error("Error creating department:", error);
      throw error;
    }
  }

  // Update department
  static async updateDepartment(id, departmentName) {
    try {
      const response = await fetch("http://localhost/EmployeeManagementSystem/backend/updateDepartment.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, department_name: departmentName }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to update department");
      }
      return { id, department_name: departmentName };
    } catch (error) {
      console.error("Error updating department:", error);
      throw error;
    }
  }

  // Delete department
  static async deleteDepartment(id) {
    try {
      const response = await fetch("http://localhost/EmployeeManagementSystem/backend/deleteDepartment.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to delete department");
      }
      return id;
    } catch (error) {
      console.error("Error deleting department:", error);
      throw error;
    }
  }
}

export default DepartmentAPI;
