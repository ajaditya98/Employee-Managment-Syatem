import { Link } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout";
import { useEmployees } from "../context/EmployeeContext";
import "./Dashboard.css";

function Dashboard() {
  const { employees } = useEmployees();

  const totalEmployees = employees.length;
  const activeEmployees = employees.filter((emp) => emp.status === "Active").length;
  const inactiveEmployees = employees.filter((emp) => emp.status === "Inactive").length;

  // Get recent 5 employee additions based on joining date
  const recentEmployees = [...employees]
    .filter((emp) => emp.joiningDate)
    .sort((a, b) => new Date(b.joiningDate) - new Date(a.joiningDate))
    .slice(0, 5);

  // Get current date formatted beautifully
  const formattedDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <AdminLayout>
      <div className="dashboard-container">
        {/* Welcome Banner Card */}
        <div className="dashboard-welcome-banner">
          <div className="welcome-banner-text">
            <span>{formattedDate}</span>
            <h1>Welcome back, Admin!</h1>
          </div>
          <div className="welcome-banner-decoration">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2a10 10 0 0 0-7.38 16.75A9.94 9.94 0 0 0 12 22a9.94 9.94 0 0 0 7.38-3.25A10 10 0 0 0 12 2z"></path>
              <circle cx="12" cy="10" r="3"></circle>
              <path d="M12 14c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"></path>
            </svg>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="dashboard-cards">
          <div className="card card-total">
            <div className="card-content">
              <h3>Total Employees</h3>
              <p>{totalEmployees}</p>
            </div>
            <div className="card-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
          </div>

          <div className="card card-active">
            <div className="card-content">
              <h3>Active Employees</h3>
              <p>{activeEmployees}</p>
            </div>
            <div className="card-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="8" cy="7" r="4"></circle>
                <polyline points="17 11 19 13 23 9"></polyline>
              </svg>
            </div>
          </div>

          <div className="card card-inactive">
            <div className="card-content">
              <h3>Inactive Employees</h3>
              <p>{inactiveEmployees}</p>
            </div>
            <div className="card-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="8" cy="7" r="4"></circle>
                <line x1="23" y1="9" x2="17" y2="15"></line>
                <line x1="17" y1="9" x2="23" y2="15"></line>
              </svg>
            </div>
          </div>
        </div>

        {/* Dynamic Split Section */}
        <div className="dashboard-grid-split">
          {/* Quick Actions Card */}
          <div className="dashboard-section-card quick-actions-card">
            <h2>Quick Actions</h2>
            <p className="section-subtitle">Commonly used administrative shortcuts</p>
            <div className="quick-actions-list">
              <Link to="/employees" state={{ openAddForm: true }} className="action-item">
                <div className="action-item-icon add-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                </div>
                <div className="action-item-text">
                  <h4>Onboard Employee</h4>
                  <p>Register a new workforce member</p>
                </div>
                <span className="arrow-right">→</span>
              </Link>

              <Link to="/employees" className="action-item">
                <div className="action-item-icon view-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="13"></line>
                    <line x1="16" y1="17" x2="8" y2="17"></line>
                    <polyline points="10 9 9 9 8 9"></polyline>
                  </svg>
                </div>
                <div className="action-item-text">
                  <h4>Directory Roster</h4>
                  <p>Browse, edit and audit profiles</p>
                </div>
                <span className="arrow-right">→</span>
              </Link>

              <Link to="/deleted-employees" className="action-item">
                <div className="action-item-icon trash-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    <line x1="10" y1="11" x2="10" y2="17"></line>
                    <line x1="14" y1="11" x2="14" y2="17"></line>
                  </svg>
                </div>
                <div className="action-item-text">
                  <h4>Trash Registry</h4>
                  <p>Review and restore deleted profiles</p>
                </div>
                <span className="arrow-right">→</span>
              </Link>
            </div>
          </div>

          {/* Recent Additions Card */}
          <div className="dashboard-section-card recent-additions-card">
            <h2>Recent Additions</h2>
            <p className="section-subtitle">Newly registered team members</p>
            {recentEmployees.length === 0 ? (
              <div className="empty-section-state">
                <p>No recent registrations found.</p>
              </div>
            ) : (
              <div className="recent-list">
                {recentEmployees.map((emp) => (
                  <div key={emp.employeeId} className="recent-list-item">
                    <div className="recent-item-avatar">
                      {emp.name.split(" ").map((n) => n[0]).join("").toUpperCase()}
                    </div>
                    <div className="recent-item-info">
                      <h4>{emp.name}</h4>
                      <p>{emp.designation || "Employee"} &bull; {emp.department}</p>
                    </div>
                    <div className="recent-item-meta">
                      <span className={`status-pill ${emp.status === "Active" ? "active" : "inactive"}`}>
                        {emp.status}
                      </span>
                      <span className="date-badge">Joined {emp.joiningDate}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

export default Dashboard;