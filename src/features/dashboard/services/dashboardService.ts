import { apiRequest } from "../../../services/apiClient";
import { API_ENDPOINTS } from "../../../services/endpoints";
import type {
  DashboardSummary,
  SuccessResponse,
} from "../types/dashboard.types";

export async function fetchDashboardSummary(): Promise<DashboardSummary> {
  const response = await apiRequest<SuccessResponse<DashboardSummary>>(
    API_ENDPOINTS.dashboardSummary,
  );
  return response.data;
}
