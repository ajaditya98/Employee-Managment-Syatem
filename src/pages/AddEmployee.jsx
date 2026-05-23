import AdminLayout from "../layouts/AdminLayout";
import EmployeeForm from "../components/EmployeeForm";

function AddEmployee() {
  return (
    <AdminLayout>
      <h1>Add Employee</h1>
      <EmployeeForm />
    </AdminLayout>
  );
}

export default AddEmployee;
