function EmployeeTable({
  employees,
  handleDelete,
  handleEdit,
  handleView,
}) {
  return (
    <table className="employee-table">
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
        {employees.map((emp) => (
          <tr
            key={emp.employeeId}
          >
            <td>
              {emp.employeeId}
            </td>

            <td>
              {emp.name}
            </td>

            <td>
              {emp.email}
            </td>

            <td>
              {emp.department}
            </td>

            <td>
              <span className={`status-badge ${emp.status === 'Active' ? 'status-active' : 'status-inactive'}`}>
                {emp.status}
              </span>
            </td>

            <td>
              <div className="table-actions">
                <button
                  className="btn btn-secondary"
                  onClick={() => handleView(emp)}
                >
                  View
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => handleEdit(emp)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(emp)}
                >
                  Delete
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default EmployeeTable;