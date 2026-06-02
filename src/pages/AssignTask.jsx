import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import AdminLayout from "../layouts/AdminLayout";
import { useEmployees } from "../context/EmployeeContext";
import TaskAPI from "../services/taskAPI";
import "./AssignTask.css"; // Specialized styling for task assignment grid and form
import "./EmployeeDashboard.css"; // Reuse Kanban and List View styling

function AssignTask() {
  const { employees } = useEmployees();

  const [formData, setFormData] = useState({
    employee_id: "",
    title: "",
    description: "",
    deadline: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [tasksLoading, setTasksLoading] = useState(true);
  const [view, setView] = useState(() => localStorage.getItem("adminTaskView") || "kanban");

  const handleViewChange = (newView) => {
    setView(newView);
    localStorage.setItem("adminTaskView", newView);
  };

  const [draggingTaskId, setDraggingTaskId] = useState(null);
  const [dragOverColumn, setDragOverColumn] = useState(null);

  const fetchTasks = async () => {
    try {
      setTasksLoading(true);
      const data = await TaskAPI.getAllTasks();
      setTasks(data);
    } catch (err) {
      toast.error(err.message || "Failed to load tasks");
    } finally {
      setTasksLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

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

  // Get active (approved and non-deleted) employees for selection
  const activeEmployees = employees.filter((emp) => !emp.deletedAt);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.employee_id || !formData.title.trim() || !formData.deadline) {
      toast.error("Please fill all required fields");
      return;
    }

    setIsSubmitting(true);
    try {
      await TaskAPI.assignTask({
        employee_id: formData.employee_id,
        title: formData.title.trim(),
        description: formData.description.trim(),
        deadline: formData.deadline,
      });

      toast.success("Task assigned successfully!");
      setFormData({
        employee_id: "",
        title: "",
        description: "",
        deadline: "",
      });
      // Instant refresh of the task list
      fetchTasks();
    } catch (err) {
      toast.error(err.message || "Failed to assign task");
    } finally {
      setIsSubmitting(false);
    }
  };

  const pendingTasksList = tasks.filter((t) => t.status === "pending");
  const inProgressTasksList = tasks.filter((t) => t.status === "in-progress");
  const completedTasksList = tasks.filter((t) => t.status === "completed");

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

      <div className="task-card-assignee" style={{ marginTop: "0.25rem", marginBottom: "0.5rem" }}>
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
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
          <circle cx="12" cy="7" r="4"></circle>
        </svg>
        <span>Assigned to: <strong>{task.employee_name}</strong></span>
      </div>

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
      <div className="assign-task-header">
        <div className="header-title-container">
          <h1>Task Orchestration</h1>
          <p>Create and assign tasks to active employees, monitor status logs, and manage workloads.</p>
        </div>
      </div>

      <div className="assign-task-grid">
        {/* Left Column: Form Card */}
        <div className="assign-task-card">
          <h2>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: "18px", height: "18px" }}>
              <path d="M12 20h9"></path>
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"></path>
            </svg>
            Assign New Task
          </h2>
          
          <form onSubmit={handleSubmit}>
            <div className="assign-form-group">
              <label htmlFor="employee_id">
                Select Assignee <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <select
                id="employee_id"
                name="employee_id"
                value={formData.employee_id}
                onChange={handleChange}
                disabled={isSubmitting}
                required
              >
                <option value="">Choose Employee</option>
                {activeEmployees.map((emp) => (
                  <option key={emp.employeeId} value={emp.employeeId}>
                    {emp.name} ({emp.employeeId})
                  </option>
                ))}
              </select>
            </div>

            <div className="assign-form-group">
              <label htmlFor="title">
                Task Title <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <input
                id="title"
                type="text"
                name="title"
                placeholder="e.g. Design Landing Page"
                value={formData.title}
                onChange={handleChange}
                disabled={isSubmitting}
                required
              />
            </div>

            <div className="assign-form-group">
              <label htmlFor="description">Task Description</label>
              <textarea
                id="description"
                name="description"
                placeholder="Provide detailed instructions..."
                value={formData.description}
                onChange={handleChange}
                disabled={isSubmitting}
                rows={5}
              />
            </div>

            <div className="assign-form-group">
              <label htmlFor="deadline">
                Deadline <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <input
                id="deadline"
                type="date"
                name="deadline"
                value={formData.deadline}
                onChange={handleChange}
                disabled={isSubmitting}
                required
              />
            </div>

            <button
              type="submit"
              className="btn-assign-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>Assigning...</>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: "16px", height: "16px" }}>
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                  Assign Task
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Column: Kanban/List View */}
        <div className="dashboard-section-card" style={{ width: "100%", margin: 0 }}>
          <div className="task-section-header">
            <div>
              <h2>Assigned Tasks</h2>
              <p className="section-subtitle">Monitor and update the status of assigned work tasks</p>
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

          {tasksLoading ? (
            <div className="empty-section-state" style={{ padding: "2rem 0" }}>
              <p>Loading assigned tasks...</p>
            </div>
          ) : tasks.length === 0 ? (
            <div className="empty-section-state" style={{ padding: "3rem 0" }}>
              <p>No tasks have been assigned yet.</p>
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
                    <th>Assigned To</th>
                    <th>Description</th>
                    <th>Due Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((task) => (
                    <tr key={task.id}>
                      <td className="task-title-cell">{task.title}</td>
                      <td style={{ fontWeight: "600", color: "var(--text-primary)" }}>{task.employee_name}</td>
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

export default AssignTask;

