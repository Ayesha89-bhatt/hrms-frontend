import { useCallback, useEffect, useState } from "react";
import {
  createEmployee,
  deleteEmployee,
  fetchEmployees,
} from "../services/employeeService";
import type { CreateEmployeePayload, Employee } from "../types/employee.types";

export function useEmployees() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeletingId, setIsDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const loadEmployees = useCallback(async () => {
    try {
      setIsLoading(true);
      setError("");
      const data = await fetchEmployees();
      setEmployees(data);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to fetch employees.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadEmployees();
  }, [loadEmployees]);

  const handleCreateEmployee = async (payload: CreateEmployeePayload) => {
    try {
      setIsSubmitting(true);
      setError("");
      const createdEmployee = await createEmployee(payload);
      setEmployees((prev) => [createdEmployee, ...prev]);
      return { success: true, message: "Employee created successfully." };
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to create employee.";
      return { success: false, message };
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteEmployee = async (employeeId: string) => {
    try {
      setIsDeletingId(employeeId);
      setError("");
      await deleteEmployee(employeeId);
      setEmployees((prev) =>
        prev.filter((employee) => employee.employee_id !== employeeId),
      );
      return { success: true, message: "Employee deleted successfully." };
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to delete employee.";
      return { success: false, message };
    } finally {
      setIsDeletingId(null);
    }
  };

  return {
    employees,
    isLoading,
    isSubmitting,
    isDeletingId,
    error,
    loadEmployees,
    handleCreateEmployee,
    handleDeleteEmployee,
  };
}
