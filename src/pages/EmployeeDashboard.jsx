import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import AdminLayout from "../layouts/AdminLayout";
import useAuth from "../hooks/useAuth";
import TaskAPI from "../services/taskAPI";
import "./Dashboard.css";
import "./EmployeeDashboard.css";

function EmployeeDashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState(() => {
    const saved = localStorage.getItem("taskView");
    if (saved === "canvas") return "kanban";
    return saved || "kanban";
  });

  const handleViewChange = (newView) => {
    setView(newView);
    localStorage.setItem("taskView", newView);
  };

  const [draggingTaskId, setDraggingTaskId] = useState(null);
  const [dragOverColumn, setDragOverColumn] = useState(null);

  const fetchTasks = async () => {
    if (!user || !user.employeeId) return;
    try {
      setLoading(true);
      const data = await TaskAPI.getEmployeeTasks(user.employeeId);
      setTasks(data);
    } catch (err) {
      toast.error(err.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [user]);

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await TaskAPI.updateTaskStatus(taskId, newStatus);
      toast.success("Task status updated successfully!");
      setTasks((prev) =>
        prev.map((task) => (task.id === taskId ? { ...task, status: newStatus } : task))
      );
    } catch (err) {
      toast.error(err.message || "Failed to update status");
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "in-progress":
        return "task-status-in-progress";
      case "completed":
        return "task-status-completed";
      default:
        return "task-status-pending";
    }
  };

  const formattedDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "E";

  const pendingTasksList = tasks.filter((t) => t.status === "pending");
  const inProgressTasksList = tasks.filter((t) => t.status === "in-progress");
  const completedTasksList = tasks.filter((t) => t.status === "completed");

  const totalTasks = tasks.length;
  const pendingTasks = pendingTasksList.length;
  const completedTasks = completedTasksList.length;

  const renderTaskCard = (task) => (
    <div
      key={task.id}
      className={`task-card ${draggingTaskId === task.id ? "dragging" : ""}`}
      draggable
      onDragStart={(e) => {
        setDraggingTaskId(task.id);
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", String(task.id));
      }}
      onDragEnd={() => {
        setDraggingTaskId(null);
      }}
    >
      <div className="task-card-header">
        <h3>{task.title}</h3>
        <span className={`task-status-badge ${getStatusClass(task.status)}`}>
          {task.status}
        </span>
      </div>
      <p className="task-card-desc">
        {task.description || "No description provided."}
      </p>
      <div className="task-card-meta">
        <span className="task-deadline">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ width: "14px", height: "14px" }}
          >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
          Due {task.deadline}
        </span>
        <select
          className="task-status-select"
          value={task.status}
          onChange={(e) => handleStatusChange(task.id, e.target.value)}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>
    </div>
  );

  return (
    <AdminLayout>
      <div className="dashboard-container">
        {/* Welcome Banner Card */}
        <div className="dashboard-welcome-banner">
          <div className="welcome-banner-text">
            <span>{formattedDate}</span>
            <h1>Welcome back, {user?.name || "Employee"}!</h1>
          </div>
          <div className="welcome-banner-decoration">
            <div className="profile-avatar" style={{ width: "80px", height: "80px", fontSize: "2rem" }}>
              {initials}
            </div>
          </div>
        </div>

        {/* Profile Card */}
        <div className="employee-profile-card">
          <div className="profile-header">
            <div className="profile-avatar">{initials}</div>
            <div className="profile-info">
              <h3>{user?.name}</h3>
              <p>{user?.designation || "Employee"}</p>
            </div>
          </div>
          <div className="profile-details-grid">
            <div className="detail-item">
              <span className="detail-label">Employee ID</span>
              <span className="detail-val">{user?.employeeId}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Email Address</span>
              <span className="detail-val">{user?.email}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Mobile Number</span>
              <span className="detail-val">{user?.mobile}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Department</span>
              <span className="detail-val">{user?.department}</span>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="dashboard-cards" style={{ marginBottom: "2rem" }}>
          <div className="card card-total">
            <div className="card-content">
              <h3>Total Tasks</h3>
              <p>{totalTasks}</p>
            </div>
          </div>

          <div className="card card-inactive" style={{ background: "rgba(245, 158, 11, 0.08)", borderColor: "rgba(245, 158, 11, 0.2)" }}>
            <div className="card-content">
              <h3 style={{ color: "#fbbf24" }}>Pending Tasks</h3>
              <p style={{ color: "#fbbf24" }}>{pendingTasks}</p>
            </div>
          </div>

          <div className="card card-active">
            <div className="card-content">
              <h3>Completed Tasks</h3>
              <p>{completedTasks}</p>
            </div>
          </div>
        </div>

        {/* Task Grid Section */}
        <div className="dashboard-section-card" style={{ width: "100%" }}>
          <div className="task-section-header">
            <div>
              <h2>My Assigned Tasks</h2>
              <p className="section-subtitle">Track and update the status of your assigned workloads</p>
            </div>
            <div className="view-toggle-container">
              <button
                type="button"
                className={`view-toggle-btn ${view === "kanban" ? "active" : ""}`}
                onClick={() => handleViewChange("kanban")}
              >
                Kanban View
              </button>
              <button
                type="button"
                className={`view-toggle-btn ${view === "list" ? "active" : ""}`}
                onClick={() => handleViewChange("list")}
              >
                List View
              </button>
            </div>
          </div>

          {loading ? (
            <div className="empty-section-state" style={{ padding: "2rem 0" }}>
              <p>Loading assigned tasks...</p>
            </div>
          ) : tasks.length === 0 ? (
            <div className="empty-section-state" style={{ padding: "3rem 0" }}>
              <p>No tasks have been assigned to you yet.</p>
            </div>
          ) : view === "kanban" ? (
            <div className="kanban-board">
              <div
                className={`kanban-column ${dragOverColumn === "pending" ? "drag-over" : ""}`}
                onDragOver={(e) => e.preventDefault()}
                onDragEnter={() => setDragOverColumn("pending")}
                onDragLeave={() => setDragOverColumn(null)}
                onDrop={async (e) => {
                  setDragOverColumn(null);
                  const taskId = e.dataTransfer.getData("text/plain");
                  if (taskId) {
                    await handleStatusChange(Number(taskId), "pending");
                  }
                }}
              >
                <div className="kanban-column-header pending">
                  <h3>Pending</h3>
                  <span className="column-count">{pendingTasksList.length}</span>
                </div>
                <div className="kanban-column-tasks">
                  {pendingTasksList.length === 0 ? (
                    <div className="kanban-empty-state">No pending tasks</div>
                  ) : (
                    pendingTasksList.map(renderTaskCard)
                  )}
                </div>
              </div>

              <div
                className={`kanban-column ${dragOverColumn === "in-progress" ? "drag-over" : ""}`}
                onDragOver={(e) => e.preventDefault()}
                onDragEnter={() => setDragOverColumn("in-progress")}
                onDragLeave={() => setDragOverColumn(null)}
                onDrop={async (e) => {
                  setDragOverColumn(null);
                  const taskId = e.dataTransfer.getData("text/plain");
                  if (taskId) {
                    await handleStatusChange(Number(taskId), "in-progress");
                  }
                }}
              >
                <div className="kanban-column-header in-progress">
                  <h3>In Progress</h3>
                  <span className="column-count">{inProgressTasksList.length}</span>
                </div>
                <div className="kanban-column-tasks">
                  {inProgressTasksList.length === 0 ? (
                    <div className="kanban-empty-state">No tasks in progress</div>
                  ) : (
                    inProgressTasksList.map(renderTaskCard)
                  )}
                </div>
              </div>

              <div
                className={`kanban-column ${dragOverColumn === "completed" ? "drag-over" : ""}`}
                onDragOver={(e) => e.preventDefault()}
                onDragEnter={() => setDragOverColumn("completed")}
                onDragLeave={() => setDragOverColumn(null)}
                onDrop={async (e) => {
                  setDragOverColumn(null);
                  const taskId = e.dataTransfer.getData("text/plain");
                  if (taskId) {
                    await handleStatusChange(Number(taskId), "completed");
                  }
                }}
              >
                <div className="kanban-column-header completed">
                  <h3>Completed</h3>
                  <span className="column-count">{completedTasksList.length}</span>
                </div>
                <div className="kanban-column-tasks">
                  {completedTasksList.length === 0 ? (
                    <div className="kanban-empty-state">No completed tasks</div>
                  ) : (
                    completedTasksList.map(renderTaskCard)
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="task-table-container">
              <table className="task-list-table">
                <thead>
                  <tr>
                    <th>Task Name</th>
                    <th>Description</th>
                    <th>Due Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((task) => (
                    <tr key={task.id}>
                      <td className="task-title-cell">{task.title}</td>
                      <td className="task-desc-cell" title={task.description}>
                        {task.description || "No description provided."}
                      </td>
                      <td className="task-date-cell">{task.deadline}</td>
                      <td>
                        <div className="task-status-cell-wrapper">
                          <span className={`task-status-badge ${getStatusClass(task.status)}`} style={{ marginRight: "0.5rem" }}>
                            {task.status}
                          </span>
                          <select
                            className="task-status-select"
                            value={task.status}
                            onChange={(e) => handleStatusChange(task.id, e.target.value)}
                          >
                            <option value="pending">Pending</option>
                            <option value="in-progress">In Progress</option>
                            <option value="completed">Completed</option>
                          </select>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}

export default EmployeeDashboard;
