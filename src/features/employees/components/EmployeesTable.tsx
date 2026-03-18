import type { Employee } from "../types/employee.types";
import "./employees-table.css";

interface EmployeesTableProps {
  employees: Employee[];
  isLoading: boolean;
  isDeletingId: string | null;
  error: string;
  onDelete: (
    employeeId: string,
  ) => Promise<{ success: boolean; message: string }>;
}

export default function EmployeesTable({
  employees,
  isLoading,
  isDeletingId,
  error,
  onDelete,
}: EmployeesTableProps) {
  const handleDelete = async (employeeId: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?",
    );

    if (!confirmed) return;

    await onDelete(employeeId);
  };

  if (isLoading) {
    return (
      <section className="employees-table-card">
        <div className="employees-table-card__header">
          <h2>Employees List</h2>
          <p>Loading employee records...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="employees-table-card">
        <div className="employees-table-card__header">
          <h2>Employees List</h2>
          <p className="employees-table__error">{error}</p>
        </div>
      </section>
    );
  }

  if (!employees.length) {
    return (
      <section className="employees-table-card">
        <div className="employees-table-card__header">
          <h2>Employees List</h2>
          <p className="employees-table__empty">
            No employees found. Add your first employee to get started.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="employees-table-card">
      <div className="employees-table-card__header">
        <div>
          <h2>Employees List</h2>
          <p>Manage employee records and remove outdated entries.</p>
        </div>
        <span className="employees-table-card__count">
          {employees.length} employee{employees.length > 1 ? "s" : ""}
        </span>
      </div>

      <div className="employees-table-wrapper">
        <table className="employees-table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((employee) => (
              <tr key={employee.employee_id}>
                <td>{employee.employee_id}</td>
                <td>{employee.full_name}</td>
                <td>{employee.email}</td>
                <td>{employee.department}</td>
                <td>
                  <button
                    className="employees-table__delete-btn"
                    type="button"
                    disabled={isDeletingId === employee.employee_id}
                    onClick={() => handleDelete(employee.employee_id)}
                  >
                    {isDeletingId === employee.employee_id
                      ? "Deleting..."
                      : "Delete"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
