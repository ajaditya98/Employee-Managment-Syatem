class TaskAPI {
  static async assignTask(taskData) {
    try {
      const response = await fetch("http://localhost/EmployeeManagementSystem/backend/assignTask.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(taskData),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Failed to assign task");
      }
      return result;
    } catch (error) {
      console.error("Assign task API error:", error);
      throw error;
    }
  }

  static async getEmployeeTasks(employeeId) {
    try {
      const response = await fetch(`http://localhost/EmployeeManagementSystem/backend/getEmployeeTasks.php?employeeId=${employeeId}`);
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Failed to fetch tasks");
      }
      return result;
    } catch (error) {
      console.error("Get employee tasks API error:", error);
      throw error;
    }
  }

  static async updateTaskStatus(taskId, status) {
    try {
      const response = await fetch("http://localhost/EmployeeManagementSystem/backend/updateTaskStatus.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ taskId, status }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Failed to update task status");
      }
      return result;
    } catch (error) {
      console.error("Update task status API error:", error);
      throw error;
    }
  }

  static async getAllTasks() {
    try {
      const response = await fetch("http://localhost/EmployeeManagementSystem/backend/get_all_tasks.php");
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Failed to fetch all tasks");
      }
      return result;
    } catch (error) {
      console.error("Get all tasks API error:", error);
      throw error;
    }
  }
}

export default TaskAPI;
