export interface Employee {
  employee_id: string;
  full_name: string;
  email: string;
  department: string;
  created_at: string;
  updated_at: string;
}

export interface CreateEmployeePayload {
  employee_id: string;
  full_name: string;
  email: string;
  department: string;
}

export interface SuccessResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface EmployeeFormState {
  employee_id: string;
  full_name: string;
  email: string;
  department: string;
}
