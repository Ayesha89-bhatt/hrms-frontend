export interface DashboardSummary {
  total_employees: number;
  total_present_today: number;
  total_absent_today: number;
}

export interface SuccessResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
