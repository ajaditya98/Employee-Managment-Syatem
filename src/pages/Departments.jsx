import { useState } from "react";
import { toast } from "react-toastify";
import AdminLayout from "../layouts/AdminLayout";
import ConfirmDialog from "../components/ConfirmDialog";
import { useDepartments } from "../context/DepartmentContext";
import "./Departments.css";

function Departments() {
  const { departments, loading, addDepartment, updateDepartment, deleteDepartment } = useDepartments();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editDept, setEditDept] = useState(null); // { id, department_name }
  const [deptName, setDeptName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Confirm delete dialog state
  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    title: "",
    message: "",
    id: null,
    name: "",
  });

  const handleEditClick = (dept) => {
    setEditDept(dept);
    setDeptName(dept.department_name);
    setIsFormOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteClick = (dept) => {
    setConfirmDialog({
      isOpen: true,
      title: "Delete Department",
      message: `Are you sure you want to delete the department "${dept.department_name}"? This action cannot be undone.`,
      id: dept.id,
      name: dept.department_name,
    });
  };

  const handleConfirmDelete = async () => {
    try {
      await deleteDepartment(confirmDialog.id);
      toast.success(`Department "${confirmDialog.name}" deleted successfully`);
      setConfirmDialog({ ...confirmDialog, isOpen: false });
    } catch (err) {
      toast.error(err.message || "Failed to delete department");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!deptName.trim()) {
      toast.error("Department name cannot be empty");
      return;
    }

    setIsSubmitting(true);
    try {
      if (editDept) {
        await updateDepartment(editDept.id, deptName.trim());
        toast.success("Department updated successfully");
      } else {
        await addDepartment(deptName.trim());
        toast.success("Department added successfully");
      }
      setDeptName("");
      setEditDept(null);
      setIsFormOpen(false);
    } catch (err) {
      toast.error(err.message || "Operation failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AdminLayout>
      <div className="departments-header">
        <div className="header-title-container">
          <h1>Department Management</h1>
          <p>Total departments: {departments.length}</p>
        </div>
        <div className="header-actions-container">
          <button
            className={`btn btn-primary toggle-form-btn ${isFormOpen ? "active" : ""}`}
            onClick={() => {
              if (isFormOpen) {
                setEditDept(null);
                setDeptName("");
                setIsFormOpen(false);
              } else {
                setIsFormOpen(true);
              }
            }}
          >
            {isFormOpen ? "✕ Close Form" : "＋ Add Department"}
          </button>
        </div>
      </div>

      {/* Collapsible form container */}
      <div className={`collapsible-form-wrapper ${isFormOpen ? "expanded" : "collapsed"}`}>
        <form className="department-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="deptName">Department Name <span className="required">*</span></label>
            <input
              id="deptName"
              type="text"
              name="deptName"
              placeholder="e.g. Engineering, Sales, HR"
              value={deptName}
              onChange={(e) => setDeptName(e.target.value)}
              disabled={isSubmitting}
              required
            />
          </div>
          <div className="form-submit">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setEditDept(null);
                setDeptName("");
                setIsFormOpen(false);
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
              {isSubmitting ? (editDept ? "Updating..." : "Adding...") : (editDept ? "Update Department" : "Add Department")}
            </button>
          </div>
        </form>
      </div>

      {loading ? (
        <div className="empty-state">
          <p>Loading departments...</p>
        </div>
      ) : departments.length === 0 ? (
        <div className="empty-state">
          <p>No departments found. Add a new department above.</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="employee-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Department Name</th>
                <th>Created At</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((dept) => (
                <tr key={dept.id}>
                  <td>{dept.id}</td>
                  <td>
                    <span className="dept-name-badge">{dept.department_name}</span>
                  </td>
                  <td>{new Date(dept.created_at).toLocaleString()}</td>
                  <td>
                    <div className="table-actions">
                      <button
                        className="btn-action btn-edit"
                        onClick={() => handleEditClick(dept)}
                        title="Edit Department"
                      >
                        Edit
                      </button>
                      <button
                        className="btn-action btn-delete"
                        onClick={() => handleDeleteClick(dept)}
                        title="Delete Department"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Confirmation delete modal */}
      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        title={confirmDialog.title}
        message={confirmDialog.message}
        onConfirm={handleConfirmDelete}
        onCancel={() =>
          setConfirmDialog({ ...confirmDialog, isOpen: false })
        }
        confirmText="Delete"
        cancelText="Cancel"
        type="warning"
      />
    </AdminLayout>
  );
}

export default Departments;
