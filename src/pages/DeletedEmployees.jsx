import { useState } from "react";
import { toast } from "react-toastify";
import AdminLayout from "../layouts/AdminLayout";
import Pagination from "../components/Pagination";
import ConfirmDialog from "../components/ConfirmDialog";
import { useEmployees } from "../context/EmployeeContext";
import "./DeletedEmployees.css";

function DeletedEmployees() {
  const { deletedEmployees, restoreEmployee } = useEmployees();
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Confirmation dialog state
  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    title: "",
    message: "",
    employeeId: null,
    employeeName: "",
  });

  // Pagination
  const totalPages = Math.ceil(deletedEmployees.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedDeleted = deletedEmployees.slice(startIndex, endIndex);

  const handleRestoreClick = (employee) => {
    setConfirmDialog({
      isOpen: true,
      title: "Restore Employee",
      message: `Are you sure you want to restore ${employee.name}? They will be moved back to the active employees list.`,
      employeeId: employee.employeeId,
      employeeName: employee.name,
    });
  };

  const handleConfirmRestore = async () => {
    try {
      await restoreEmployee(confirmDialog.employeeId);
      toast.success(`${confirmDialog.employeeName} has been restored`);
      setConfirmDialog({ ...confirmDialog, isOpen: false });
      
      const updatedLength = deletedEmployees.length - 1;
      const updatedTotalPages = Math.ceil(updatedLength / itemsPerPage);
      if (currentPage > updatedTotalPages && currentPage > 1) {
        setCurrentPage(updatedTotalPages);
      }
    } catch (err) {
      toast.error(err.message || "Failed to restore employee");
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AdminLayout>
      <div className="deleted-employees">
        <h1>Deleted Employees</h1>

        {deletedEmployees.length === 0 ? (
          <div className="empty-deleted">
            <p>No deleted employees to restore</p>
          </div>
        ) : (
          <>
            <p className="deleted-info">
              Total deleted employees: {deletedEmployees.length}
            </p>
            <table className="deleted-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {paginatedDeleted.map((emp) => (
                  <tr key={emp.employeeId}>
                    <td>{emp.employeeId}</td>
                    <td>{emp.name}</td>
                    <td>{emp.email}</td>
                    <td>{emp.department}</td>
                    <td>{emp.status}</td>
                    <td>
                      <button
                        className="btn btn-secondary"
                        onClick={() => handleRestoreClick(emp)}
                      >
                        Restore
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              itemsPerPage={itemsPerPage}
              totalItems={deletedEmployees.length}
              onItemsPerPageChange={(size) => {
                setItemsPerPage(size);
                setCurrentPage(1);
              }}
            />
          </>
        )}
      </div>

      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        title={confirmDialog.title}
        message={confirmDialog.message}
        onConfirm={handleConfirmRestore}
        onCancel={() =>
          setConfirmDialog({ ...confirmDialog, isOpen: false })
        }
        confirmText="Restore"
        cancelText="Cancel"
        type="success"
      />
    </AdminLayout>
  );
}

export default DeletedEmployees;