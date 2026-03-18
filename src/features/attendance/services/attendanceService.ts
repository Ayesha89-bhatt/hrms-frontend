import { apiRequest } from "../../../services/apiClient";
import { API_ENDPOINTS } from "../../../services/endpoints";
import type {
  AttendanceRecord,
  MarkAttendancePayload,
  SuccessResponse,
} from "../types/attendance.types";

export async function fetchAttendance(
  date?: string,
): Promise<AttendanceRecord[]> {
  const query = date ? `?date=${encodeURIComponent(date)}` : "";
  const response = await apiRequest<SuccessResponse<AttendanceRecord[]>>(
    `${API_ENDPOINTS.attendance}${query}`,
  );
  return response.data;
}

export async function fetchAttendanceByEmployee(
  employeeId: string,
): Promise<AttendanceRecord[]> {
  const response = await apiRequest<SuccessResponse<AttendanceRecord[]>>(
    `${API_ENDPOINTS.attendance}/${employeeId}`,
  );
  return response.data;
}

export async function markAttendance(
  payload: MarkAttendancePayload,
): Promise<AttendanceRecord> {
  const response = await apiRequest<SuccessResponse<AttendanceRecord>>(
    API_ENDPOINTS.attendance,
    {
      method: "POST",
      body: payload,
    },
  );
  return response.data;
}
