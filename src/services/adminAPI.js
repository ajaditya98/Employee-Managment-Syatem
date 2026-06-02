class AdminAPI {
  static async getPendingEmployees() {
    try {
      const response = await fetch("http://localhost/EmployeeManagementSystem/backend/getPendingEmployees.php");
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Failed to fetch pending employees");
      }
      return result;
    } catch (error) {
      console.error("Get pending employees API error:", error);
      throw error;
    }
  }

  static async approveEmployee(employeeId, status) {
    try {
      const response = await fetch("http://localhost/EmployeeManagementSystem/backend/approveEmployee.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ employeeId, status }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Failed to approve/reject employee");
      }
      return result;
    } catch (error) {
      console.error("Approve employee API error:", error);
      throw error;
    }
  }
}

export default AdminAPI;
