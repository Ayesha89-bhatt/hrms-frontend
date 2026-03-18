import AttendanceFilters from "../components/AttendanceFilters";
import AttendanceForm from "../components/AttendanceForm";
import AttendanceTable from "../components/AttendanceTable";
import { useAttendance } from "../hooks/useAttendance";
import "../attendance.css";

export default function AttendancePage() {
  const {
    attendanceRecords,
    isLoading,
    isSubmitting,
    error,
    activeDateFilter,
    activeEmployeeFilter,
    handleMarkAttendance,
    handleFilterByDate,
    handleFilterByEmployee,
    clearFilters,
  } = useAttendance();

  return (
    <section className="attendance-page">
      <div className="attendance-page__header">
        <h1>Attendance</h1>
        <p>
          Mark employee attendance, review records, and apply quick filters by
          date or employee ID.
        </p>
      </div>

      <div className="attendance-page__content">
        <AttendanceForm
          isSubmitting={isSubmitting}
          onSubmit={handleMarkAttendance}
        />

        <AttendanceFilters
          activeDateFilter={activeDateFilter}
          activeEmployeeFilter={activeEmployeeFilter}
          onFilterByDate={handleFilterByDate}
          onFilterByEmployee={handleFilterByEmployee}
          onClearFilters={clearFilters}
        />

        <AttendanceTable
          records={attendanceRecords}
          isLoading={isLoading}
          error={error}
        />
      </div>
    </section>
  );
}
