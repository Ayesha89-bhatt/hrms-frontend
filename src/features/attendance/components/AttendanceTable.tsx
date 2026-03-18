import type { AttendanceRecord } from "../types/attendance.types";
import "./attendance-table.css";

interface AttendanceTableProps {
  records: AttendanceRecord[];
  isLoading: boolean;
  error: string;
}

export default function AttendanceTable({
  records,
  isLoading,
  error,
}: AttendanceTableProps) {
  if (isLoading) {
    return (
      <section className="attendance-table-card">
        <div className="attendance-table-card__header">
          <h2>Attendance Records</h2>
          <p>Loading attendance records...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="attendance-table-card">
        <div className="attendance-table-card__header">
          <h2>Attendance Records</h2>
          <p className="attendance-table__error">{error}</p>
        </div>
      </section>
    );
  }

  if (!records.length) {
    return (
      <section className="attendance-table-card">
        <div className="attendance-table-card__header">
          <h2>Attendance Records</h2>
          <p className="attendance-table__empty">
            No attendance records found for the selected criteria.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="attendance-table-card">
      <div className="attendance-table-card__header">
        <div>
          <h2>Attendance Records</h2>
          <p>Review daily attendance history for employees.</p>
        </div>

        <span className="attendance-table-card__count">
          {records.length} record{records.length > 1 ? "s" : ""}
        </span>
      </div>

      <div className="attendance-table-wrapper">
        <table className="attendance-table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {records.map((record, index) => (
              <tr key={`${record.employee_id}-${record.date}-${index}`}>
                <td>{record.employee_id}</td>
                <td>{record.date}</td>
                <td>
                  <span
                    className={
                      record.status === "PRESENT"
                        ? "attendance-status attendance-status--present"
                        : "attendance-status attendance-status--absent"
                    }
                  >
                    {record.status === "PRESENT" ? "Present" : "Absent"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
