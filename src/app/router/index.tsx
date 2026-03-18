import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "../../components/layout/AppLayout";
import DashboardPage from "../../features/dashboard/pages/DashboardPage";
import EmployeesPage from "../../features/employees/pages/EmployeesPage";
import AttendancePage from "../../features/attendance/pages/AttendancePage";

export function AppRouter() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/employees" element={<EmployeesPage />} />
        <Route path="/attendance" element={<AttendancePage />} />
      </Route>
    </Routes>
  );
}
