import EmployeeForm from "../components/EmployeeForm";
import EmployeesTable from "../components/EmployeesTable";
import { useEmployees } from "../hooks/useEmployees";
import "../employees.css";

export default function EmployeesPage() {
  const {
    employees,
    isLoading,
    isSubmitting,
    isDeletingId,
    error,
    handleCreateEmployee,
    handleDeleteEmployee,
  } = useEmployees();

  return (
    <section className="employees-page">
      <div className="employees-page__header">
        <h1>Employees</h1>
        <p>
          Add, review, and manage employee records through a clean admin
          interface.
        </p>
      </div>

      <div className="employees-page__content">
        <EmployeeForm
          isSubmitting={isSubmitting}
          onSubmit={handleCreateEmployee}
        />

        <EmployeesTable
          employees={employees}
          isLoading={isLoading}
          isDeletingId={isDeletingId}
          error={error}
          onDelete={handleDeleteEmployee}
        />
      </div>
    </section>
  );
}
