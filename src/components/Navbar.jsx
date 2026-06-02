import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function Navbar({ onToggleSidebar }) {
  const navigate = useNavigate();
  const { logoutUser, user } = useAuth();

  const handleLogout = () => {
    logoutUser();
    navigate("/");
  };

  return (
    <div className="navbar">
      <div className="navbar-left">
        <button
          className="sidebar-toggle-btn"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
        >
          ☰
        </button>
        <h2>Employee Management System</h2>
      </div>

      <div className="navbar-right">
        <span>Welcome {user?.name || "User"}</span>
        <button
          onClick={handleLogout}
          className="btn btn-danger"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;