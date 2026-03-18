import { useState } from "react";
import "./attendance-filters.css";

interface AttendanceFiltersProps {
  activeDateFilter: string;
  activeEmployeeFilter: string;
  onFilterByDate: (date: string) => Promise<void>;
  onFilterByEmployee: (employeeId: string) => Promise<void>;
  onClearFilters: () => Promise<void>;
}

export default function AttendanceFilters({
  activeDateFilter,
  activeEmployeeFilter,
  onFilterByDate,
  onFilterByEmployee,
  onClearFilters,
}: AttendanceFiltersProps) {
  const [date, setDate] = useState(activeDateFilter);
  const [employeeId, setEmployeeId] = useState(activeEmployeeFilter);

  const handleApplyFilters = async () => {
    if (employeeId.trim()) {
      await onFilterByEmployee(employeeId.trim());
      return;
    }

    await onFilterByDate(date);
  };

  const handleClear = async () => {
    setDate("");
    setEmployeeId("");
    await onClearFilters();
  };

  return (
    <section className="attendance-filters-card">
      <div className="attendance-filters-card__header">
        <h2>Filters</h2>
        <p>Filter attendance by date or employee ID.</p>
      </div>

      <div className="attendance-filters">
        <div className="attendance-filters__field">
          <label htmlFor="attendance_filter_date">Date</label>
          <input
            id="attendance_filter_date"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </div>

        <div className="attendance-filters__field">
          <label htmlFor="attendance_filter_employee_id">Employee ID</label>
          <input
            id="attendance_filter_employee_id"
            type="text"
            value={employeeId}
            onChange={(event) => setEmployeeId(event.target.value)}
            placeholder="EMP001"
          />
        </div>

        <div className="attendance-filters__actions">
          <button
            className="attendance-filters__button attendance-filters__button--primary"
            type="button"
            onClick={handleApplyFilters}
          >
            Apply Filters
          </button>

          <button
            className="attendance-filters__button attendance-filters__button--secondary"
            type="button"
            onClick={handleClear}
          >
            Clear
          </button>
        </div>
      </div>
    </section>
  );
}
