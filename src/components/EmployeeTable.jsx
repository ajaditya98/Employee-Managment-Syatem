import { useState, useEffect, useRef } from "react";

function EmployeeTable({
  employees,
  handleDelete,
  handleEdit,
  handleView,
  handleApprove,
  handleReject,
}) {
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const dropdownRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdownId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleDropdown = (id, e) => {
    e.stopPropagation();
    setOpenDropdownId(openDropdownId === id ? null : id);
  };

  const getInitials = (name) => {
    if (!name) return "E";
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return parts[0].slice(0, 2).toUpperCase();
  };

  const renderStatusBadge = (approvalStatus) => {
    switch (approvalStatus) {
      case "approved":
        return (
          <span className="status-badge status-active">
            <span className="status-dot"></span> Active
          </span>
        );
      case "pending":
        return (
          <span className="status-badge status-pending">
            <span className="status-dot"></span> Pending Approval
          </span>
        );
      case "rejected":
      default:
        return (
          <span className="status-badge status-inactive">
            <span className="status-dot"></span> Inactive
          </span>
        );
    }
  };

  return (
    <div className="employee-table-wrapper">
      <table className="employee-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Employee</th>
            <th>Department</th>
            <th>Status</th>
            <th style={{ width: "120px" }}>Action</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp.employeeId}>
              <td style={{ fontWeight: "600", color: "var(--text-muted)", fontSize: "0.85rem" }}>
                {emp.employeeId}
              </td>

              <td className="employee-profile-cell">
                <div className="employee-avatar">
                  {getInitials(emp.name)}
                </div>
                <div className="employee-info-col">
                  <span className="employee-name">{emp.name}</span>
                  <span className="employee-email">{emp.email}</span>
                </div>
              </td>

              <td style={{ fontWeight: "500" }}>
                {emp.department}
              </td>

              <td>
                {renderStatusBadge(emp.approval_status)}
              </td>

              <td>
                <div className="action-cell-wrapper">
                  <button
                    className="action-icon-btn text-primary"
                    onClick={() => handleView(emp)}
                    title="View Details"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: "15px", height: "15px" }}>
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                  </button>
                  
                  <button
                    className="action-icon-btn text-warning"
                    onClick={() => handleEdit(emp)}
                    title="Edit Employee"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: "15px", height: "15px" }}>
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                      <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1Z"></path>
                    </svg>
                  </button>

                  <div className="dropdown-container" ref={openDropdownId === emp.employeeId ? dropdownRef : null}>
                    <button
                      className="action-icon-btn"
                      onClick={(e) => toggleDropdown(emp.employeeId, e)}
                      title="More Actions"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: "15px", height: "15px" }}>
                        <circle cx="12" cy="12" r="1"></circle>
                        <circle cx="12" cy="5" r="1"></circle>
                        <circle cx="12" cy="19" r="1"></circle>
                      </svg>
                    </button>
                    
                    {openDropdownId === emp.employeeId && (
                      <div className="dropdown-menu show">
                        {emp.approval_status === 'pending' && (
                          <>
                            <button
                              className="dropdown-item text-success"
                              onClick={() => {
                                handleApprove(emp);
                                setOpenDropdownId(null);
                              }}
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: "14px", height: "14px", marginRight: "8px" }}>
                                <polyline points="20 6 9 17 4 12"></polyline>
                              </svg>
                              Approve
                            </button>
                            <button
                              className="dropdown-item text-danger"
                              onClick={() => {
                                handleReject(emp);
                                setOpenDropdownId(null);
                              }}
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: "14px", height: "14px", marginRight: "8px" }}>
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                              </svg>
                              Reject
                            </button>
                          </>
                        )}
                        
                        {emp.approval_status === 'rejected' && (
                          <button
                            className="dropdown-item text-success"
                            onClick={() => {
                              handleApprove(emp);
                              setOpenDropdownId(null);
                            }}
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: "14px", height: "14px", marginRight: "8px" }}>
                              <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                            Approve
                          </button>
                        )}
                        
                        {emp.approval_status === 'approved' && (
                          <button
                            className="dropdown-item text-warning"
                            onClick={() => {
                              handleReject(emp);
                              setOpenDropdownId(null);
                            }}
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: "14px", height: "14px", marginRight: "8px" }}>
                              <line x1="18" y1="6" x2="6" y2="18"></line>
                              <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                            Reject / Inactivate
                          </button>
                        )}

                        <button
                          className="dropdown-item text-danger"
                          onClick={() => {
                            handleDelete(emp);
                            setOpenDropdownId(null);
                          }}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: "14px", height: "14px", marginRight: "8px" }}>
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            <line x1="10" y1="11" x2="10" y2="17"></line>
                            <line x1="14" y1="11" x2="14" y2="17"></line>
                          </svg>
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeTable;