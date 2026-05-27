import { NavLink } from "react-router-dom";

function Sidebar({ isOpen, onClose }) {
  const handleLinkClick = () => {
    if (onClose) {
      onClose();
    }
  };

  return (
    <div className={`sidebar ${isOpen ? "open" : ""}`}>
      <div className="sidebar-header">
        <h2 className="logo">Admin Panel</h2>
        {onClose && (
          <button className="sidebar-close-btn" onClick={onClose} aria-label="Close sidebar">
            ✕
          </button>
        )}
      </div>

      <ul>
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
          <NavLink to="/deleted-employees" onClick={handleLinkClick}>
            Deleted Employees
          </NavLink>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;