import { apiRequest } from "../../../services/apiClient";
import { API_ENDPOINTS } from "../../../services/endpoints";
import type {
  CreateEmployeePayload,
  Employee,
  SuccessResponse,
} from "../types/employee.types";

export async function fetchEmployees(): Promise<Employee[]> {
  const response = await apiRequest<SuccessResponse<Employee[]>>(
    API_ENDPOINTS.employees,
  );
  return response.data;
}

export async function createEmployee(
  payload: CreateEmployeePayload,
): Promise<Employee> {
  const response = await apiRequest<SuccessResponse<Employee>>(
    API_ENDPOINTS.employees,
    {
      method: "POST",
      body: payload,
    },
  );
  return response.data;
}

export async function deleteEmployee(employeeId: string): Promise<void> {
  await apiRequest<SuccessResponse<null>>(
    `${API_ENDPOINTS.employees}/${employeeId}`,
    {
      method: "DELETE",
    },
  );
}
