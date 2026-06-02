class AuthAPI {
  static async register(employeeData) {
    try {
      const response = await fetch("http://localhost/EmployeeManagementSystem/backend/register_employee.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(employeeData),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Registration failed");
      }
      return result;
    } catch (error) {
      console.error("Registration API error:", error);
      throw error;
    }
  }

  static async login(email, password) {
    try {
      const response = await fetch("http://localhost/EmployeeManagementSystem/backend/login.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Login failed");
      }
      return result; // contains { message, role, user }
    } catch (error) {
      console.error("Login API error:", error);
      throw error;
    }
  }
}

export default AuthAPI;
