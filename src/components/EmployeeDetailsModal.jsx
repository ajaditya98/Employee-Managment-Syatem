import { useEffect } from "react";
import "./EmployeeDetailsModal.css";

function EmployeeDetailsModal({ employee, isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !employee) return null;

  const initials = employee.name
    ? employee.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "";

  return (
    <>
      <div className="details-overlay" onClick={onClose}></div>
      <div className="details-modal" role="dialog" aria-modal="true">
        <div className="details-header">
          <h2>Employee Details</h2>
          <button className="details-close-btn" onClick={onClose} aria-label="Close details">
            ✕
          </button>
        </div>

        <div className="details-content">
          {/* Avatar Profile Section */}
          <div className="details-profile-header">
            <div className="details-avatar">{initials}</div>
            <div className="details-profile-meta">
              <h3>{employee.name}</h3>
              <p>{employee.designation || "Employee"}</p>
              <span className={`status-badge ${employee.status === "Active" ? "status-active" : "status-inactive"}`}>
                {employee.status}
              </span>
            </div>
          </div>

          {/* Grid of Profile Details */}
          <div className="details-grid">
            <div className="details-item">
              <span className="details-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
              </span>
              <div className="details-text">
                <span className="details-label">Employee ID</span>
                <span className="details-value">{employee.employeeId}</span>
              </div>
            </div>

            <div className="details-item">
              <span className="details-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              </span>
              <div className="details-text">
                <span className="details-label">Email Address</span>
                <span className="details-value">{employee.email}</span>
              </div>
            </div>

            <div className="details-item">
              <span className="details-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              </span>
              <div className="details-text">
                <span className="details-label">Mobile Number</span>
                <span className="details-value">{employee.mobile}</span>
              </div>
            </div>

            <div className="details-item">
              <span className="details-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
              </span>
              <div className="details-text">
                <span className="details-label">Department</span>
                <span className="details-value">{employee.department}</span>
              </div>
            </div>

            <div className="details-item">
              <span className="details-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
              </span>
              <div className="details-text">
                <span className="details-label">Designation</span>
                <span className="details-value">{employee.designation || "Not Assigned"}</span>
              </div>
            </div>

            <div className="details-item">
              <span className="details-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
              </span>
              <div className="details-text">
                <span className="details-label">Joining Date</span>
                <span className="details-value">{employee.joiningDate || "Not Provided"}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="details-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Close Profile
          </button>
        </div>
      </div>
    </>
  );
}

export default EmployeeDetailsModal;
