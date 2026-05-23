import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout";
import EmployeeForm from "../components/EmployeeForm";
import { useEmployees } from "../context/EmployeeContext";

function EditEmployee() {
  const { id } = useParams();
  const { getEmployeeById } = useEmployees();
  const [editEmployee, setEditEmployee] = useState(null);

  useEffect(() => {
    const emp = getEmployeeById(id);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEditEmployee(emp || null);
  }, [id, getEmployeeById]);

  return (
    <AdminLayout>
      <h1>Edit Employee</h1>
      <EmployeeForm editEmployee={editEmployee} setEditEmployee={setEditEmployee} />
    </AdminLayout>
  );
}

export default EditEmployee;