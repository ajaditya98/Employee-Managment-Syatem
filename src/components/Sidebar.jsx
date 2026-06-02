import { NavLink } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function Sidebar({ isOpen, onClose }) {
  const { userRole } = useAuth();
  
  const handleLinkClick = () => {
    if (onClose) {
      onClose();
    }
  };

  return (
    <div className={`sidebar ${isOpen ? "open" : ""}`}>
      <div className="sidebar-header">
        <h2 className="logo">{userRole === "admin" ? "Admin Panel" : "Employee Panel"}</h2>
        {onClose && (
          <button className="sidebar-close-btn" onClick={onClose} aria-label="Close sidebar">
            ✕
          </button>
        )}
      </div>

      <ul>
        {userRole === "admin" ? (
          <>
            <li>
              <NavLink to="/dashboard" onClick={handleLinkClick}>
                Dashboard
              </NavLink>
            </li>

            <li>
              <NavLink to="/employees" onClick={handleLinkClick}>
                Employees
              </NavLink>
            </li>

            <li>
              <NavLink to="/departments" onClick={handleLinkClick}>
                Department
              </NavLink>
            </li>

            <li>
              <NavLink to="/assign-task" onClick={handleLinkClick}>
                Assign Task
              </NavLink>
            </li>

            <li>
              <NavLink to="/deleted-employees" onClick={handleLinkClick}>
                Deleted Employees
              </NavLink>
            </li>
          </>
        ) : (
          <>
            <li>
              <NavLink to="/employee-dashboard" onClick={handleLinkClick}>
                My Tasks
              </NavLink>
            </li>
          </>
        )}
      </ul>
    </div>
  );
}

export default Sidebar;