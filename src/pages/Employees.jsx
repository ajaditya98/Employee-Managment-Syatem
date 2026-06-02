import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import AdminLayout from "../layouts/AdminLayout";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeTable from "../components/EmployeeTable";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import ConfirmDialog from "../components/ConfirmDialog";
import EmployeeDetailsModal from "../components/EmployeeDetailsModal";
import { useEmployees } from "../context/EmployeeContext";
import { useDepartments } from "../context/DepartmentContext"; // Added department context
import "./Employees.css";

function Employees() {
  const { employees, deletedEmployees, deleteEmployee, approveEmployee, rejectEmployee } = useEmployees();
  const { departments } = useDepartments(); // Added departments list
  const location = useLocation();

  const [search, setSearch] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [editEmployee, setEditEmployee] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  
  // Collapse form drawer state
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    if (location.state?.openAddForm) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsFormOpen(true);
      // Clean up location state to avoid re-opening on subsequent updates
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  // Selected employee for detail modal state
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  // Confirmation dialog state
  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    title: "",
    message: "",
    action: null,
    employeeId: null,
    employeeName: "",
  });

  const normalizedSearch = search.trim().toLowerCase();

  const filteredEmployees = employees.filter((emp) => {
    // 1. Department filter
    if (selectedDepartment && emp.department !== selectedDepartment) {
      return false;
    }

    // 2. Status filter
    if (selectedStatus) {
      if (selectedStatus === "Active" && emp.approval_status !== "approved") {
        return false;
      }
      if (selectedStatus === "Pending" && emp.approval_status !== "pending") {
        return false;
      }
      if (selectedStatus === "Inactive" && emp.approval_status !== "rejected") {
        return false;
      }
    }

    // 3. Search query filter
    if (!normalizedSearch) return true;

    return [
      emp.name,
      emp.email,
      emp.department,
      emp.designation,
      emp.employeeId
    ]
      .filter(Boolean)
      .some((value) =>
        value
          .toString()
          .toLowerCase()
          .includes(normalizedSearch)
      );
  });

  // Reset to page 1 when search changes
  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  // Pagination
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedEmployees = filteredEmployees.slice(startIndex, endIndex);

  const handleEdit = (employee) => {
    setEditEmployee(employee);
    setIsFormOpen(true); // Open form drawer on edit click
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteClick = (employee) => {
    setConfirmDialog({
      isOpen: true,
      title: "Delete Employee",
      message: `Are you sure you want to delete ${employee.name}? This action can be undone from the Deleted Employees section.`,
      action: "delete",
      employeeId: employee.employeeId,
      employeeName: employee.name,
    });
  };

  const handleConfirmDelete = async () => {
    try {
      await deleteEmployee(confirmDialog.employeeId);
      toast.success(`${confirmDialog.employeeName} has been deleted`);
      setConfirmDialog({ ...confirmDialog, isOpen: false });
      
      // Handle page index adjustment if the last item of a page is deleted
      const updatedLength = employees.length - 1;
      const updatedTotalPages = Math.ceil(updatedLength / itemsPerPage);
      if (currentPage > updatedTotalPages && currentPage > 1) {
        setCurrentPage(updatedTotalPages);
      }
    } catch (err) {
      toast.error(err.message || "Failed to delete employee");
    }
  };

  const handleApprove = async (employee) => {
    try {
      await approveEmployee(employee.employeeId);
      toast.success(`${employee.name} approved successfully`);
    } catch (err) {
      toast.error(err.message || "Failed to approve employee");
    }
  };

  const handleReject = async (employee) => {
    try {
      await rejectEmployee(employee.employeeId);
      toast.success(`${employee.name} rejected successfully`);
    } catch (err) {
      toast.error(err.message || "Failed to reject employee");
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AdminLayout>
      <div className="employees-header">
        <div className="header-title-container">
          <h1>Employee Management</h1>
          <p>
            Active employees: {employees.length} | Deleted: {deletedEmployees.length}
          </p>
        </div>
        <div className="header-actions-container">
          <button 
            className={`btn btn-primary toggle-form-btn ${isFormOpen ? "active" : ""}`}
            onClick={() => {
              if (isFormOpen) {
                setEditEmployee(null);
                setIsFormOpen(false);
              } else {
                setIsFormOpen(true);
              }
            }}
          >
            {isFormOpen ? "✕ Close Form" : "＋ Add Employee"}
          </button>
        </div>
      </div>

      {/* Collapsible form container */}
      <div className={`collapsible-form-wrapper ${isFormOpen ? "expanded" : "collapsed"}`}>
        <EmployeeForm
          editEmployee={editEmployee}
          setEditEmployee={setEditEmployee}
          onCancel={() => {
            setEditEmployee(null);
            setIsFormOpen(false);
          }}
        />
      </div>

      {/* Table controls bar */}
      <div className="table-controls-bar">
        <div className="search-input-wrap">
          <SearchBar search={search} setsearch={handleSearch} />
        </div>
        <div className="filter-select-group">
          <select
            className="filter-select"
            value={selectedDepartment}
            onChange={(e) => {
              setSelectedDepartment(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="">All Departments</option>
            {departments && departments.map((dept) => (
              <option key={dept.id} value={dept.department_name}>
                {dept.department_name}
              </option>
            ))}
          </select>

          <select
            className="filter-select"
            value={selectedStatus}
            onChange={(e) => {
              setSelectedStatus(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Pending">Pending Approval</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      {filteredEmployees.length === 0 ? (
        <div className="empty-state">
          <p>No employees match your criteria.</p>
        </div>
      ) : (
        <>
          <EmployeeTable
            employees={paginatedEmployees}
            handleDelete={handleDeleteClick}
            handleEdit={handleEdit}
            handleView={(emp) => setSelectedEmployee(emp)}
            handleApprove={handleApprove}
            handleReject={handleReject}
          />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            itemsPerPage={itemsPerPage}
            totalItems={filteredEmployees.length}
            onItemsPerPageChange={(size) => {
              setItemsPerPage(size);
              setCurrentPage(1);
            }}
          />
        </>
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

      {/* Details modal */}
      <EmployeeDetailsModal
        employee={selectedEmployee}
        isOpen={!!selectedEmployee}
        onClose={() => setSelectedEmployee(null)}
      />
    </AdminLayout>
  );
}

export default Employees;