import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { useEmployees } from "../context/EmployeeContext";
import { useDepartments } from "../context/DepartmentContext";
import "./EmployeeForm.css";

function EmployeeForm({
  editEmployee,
  setEditEmployee,
  onCancel,
}) {
  const [employee, setEmployee] = useState({
    employeeId: "",
    name: "",
    email: "",
    mobile: "",
    department: "",
    designation: "",
    joiningDate: "",
    status: "Active",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Autofill form when Edit button clicked
  useEffect(() => {
    if (editEmployee) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setEmployee(editEmployee);
    } else {
      setEmployee({
        employeeId: "",
        name: "",
        email: "",
        mobile: "",
        department: "",
        designation: "",
        joiningDate: "",
        status: "Active",
      });
    }
  }, [editEmployee]);

  // Handle input changes
  const { employees: ctxEmployees, addEmployee, updateEmployee } = useEmployees();
  const { departments, loading: loadingDepartments } = useDepartments();

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

  // Validation
  const validateForm = () => {
    if (
      !employee.employeeId.trim() ||
      !employee.name.trim() ||
      !employee.email.trim() ||
      !employee.mobile.trim() ||
      !employee.department.trim()
    ) {
      toast.error("Please fill all required fields");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(employee.email.trim())) {
      toast.error("Invalid Email Format");
      return false;
    }

    const mobileRegex = /^\d{10}$/;
    if (!mobileRegex.test(employee.mobile.trim())) {
      toast.error("Mobile number must be exactly 10 digits (numbers only)");
      return false;
    }

    // Check duplicate Employee ID client-side (for additions)
    if (!editEmployee) {
      const duplicateId = ctxEmployees.find(
        (emp) => emp.employeeId.trim().toLowerCase() === employee.employeeId.trim().toLowerCase()
      );
      if (duplicateId) {
        toast.error("Employee ID already exists");
        return false;
      }
    }

    // Check duplicate Email client-side (case-insensitive)
    const duplicateEmail = ctxEmployees.find(
      (emp) =>
        emp.email.trim().toLowerCase() === employee.email.trim().toLowerCase() &&
        emp.employeeId !== employee.employeeId
    );

    if (duplicateEmail) {
      toast.error("Email already exists");
      return false;
    }

    return true;
  };

  // Add / Update Employee
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // UPDATE
      if (editEmployee) {
        await updateEmployee(employee);
        toast.success("Employee Updated Successfully");
        if (setEditEmployee) {
          setEditEmployee(null);
        }
        if (onCancel) {
          onCancel();
        }
      } else {
        // ADD
        await addEmployee(employee);
        toast.success("Employee Added Successfully");
        if (onCancel) {
          onCancel();
        }
      }

      // Reset form
      setEmployee({
        employeeId: "",
        name: "",
        email: "",
        mobile: "",
        department: "",
        designation: "",
        joiningDate: "",
        status: "Active",
      });
    } catch (error) {
      toast.error(error.message || "Operation failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="employeeId">Employee ID <span className="required">*</span></label>
        <input
          id="employeeId"
          type="text"
          name="employeeId"
          placeholder="e.g. EMP101"
          value={employee.employeeId}
          onChange={handleChange}
          disabled={isSubmitting || !!editEmployee}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="name">Employee Name <span className="required">*</span></label>
        <input
          id="name"
          type="text"
          name="name"
          placeholder="e.g. John Doe"
          value={employee.name}
          onChange={handleChange}
          disabled={isSubmitting}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email Address <span className="required">*</span></label>
        <input
          id="email"
          type="email"
          name="email"
          placeholder="e.g. john@example.com"
          value={employee.email}
          onChange={handleChange}
          disabled={isSubmitting}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="mobile">Mobile Number <span className="required">*</span></label>
        <input
          id="mobile"
          type="text"
          name="mobile"
          placeholder="10-digit mobile number"
          value={employee.mobile}
          onChange={handleChange}
          disabled={isSubmitting}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="department">Department <span className="required">*</span></label>
        <select
          id="department"
          name="department"
          value={employee.department}
          onChange={handleChange}
          disabled={isSubmitting || loadingDepartments}
          required
        >
          <option value="">Select Department</option>
          {departments.map((dept) => (
            <option key={dept.id} value={dept.department_name}>
              {dept.department_name}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="designation">Designation</label>
        <input
          id="designation"
          type="text"
          name="designation"
          placeholder="e.g. Software Engineer"
          value={employee.designation}
          onChange={handleChange}
          disabled={isSubmitting}
        />
      </div>

      <div className="form-group">
        <label htmlFor="joiningDate">Joining Date</label>
        <input
          id="joiningDate"
          type="date"
          name="joiningDate"
          value={employee.joiningDate}
          onChange={handleChange}
          disabled={isSubmitting}
        />
      </div>

      <div className="form-group">
        <label htmlFor="status">Status</label>
        <select
          id="status"
          name="status"
          value={employee.status}
          onChange={handleChange}
          disabled={isSubmitting}
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <div className="form-submit">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => {
            if (setEditEmployee) {
              setEditEmployee(null);
            }
            if (onCancel) {
              onCancel();
            } else {
              setEmployee({
                employeeId: "",
                name: "",
                email: "",
                mobile: "",
                department: "",
                designation: "",
                joiningDate: "",
                status: "Active",
              });
            }
          }}
          disabled={isSubmitting}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <span className="spinner"></span>
              {editEmployee ? " Updating..." : " Adding..."}
            </>
          ) : editEmployee ? (
            "Update Employee"
          ) : (
            "Add Employee"
          )}
        </button>
      </div>
    </form>
  );
}

export default EmployeeForm;