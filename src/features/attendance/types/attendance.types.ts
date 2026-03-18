export type AttendanceStatus = "Present" | "Absent";

export interface AttendanceRecord {
  employee_id: string;
  date: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface MarkAttendancePayload {
  employee_id: string;
  date: string;
  status: AttendanceStatus;
}

export interface AttendanceFormState {
  employee_id: string;
  date: string;
  status: AttendanceStatus;
}

export interface AttendanceFiltersState {
  date: string;
  employeeId: string;
}

export interface SuccessResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
