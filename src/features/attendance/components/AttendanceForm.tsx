import { useState } from "react";
import type {
  AttendanceFormState,
  AttendanceStatus,
  MarkAttendancePayload,
} from "../types/attendance.types";
import "./attendance-form.css";

interface AttendanceFormProps {
  isSubmitting: boolean;
  onSubmit: (
    payload: MarkAttendancePayload,
  ) => Promise<{ success: boolean; message: string }>;
}

const initialFormState: AttendanceFormState = {
  employee_id: "",
  date: "",
  status: "Present",
};

export default function AttendanceForm({
  isSubmitting,
  onSubmit,
}: AttendanceFormProps) {
  const [form, setForm] = useState<AttendanceFormState>(initialFormState);
  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    if (!form.employee_id.trim()) return "Employee ID is required.";
    if (!form.date.trim()) return "Date is required.";
    if (!form.status.trim()) return "Status is required.";
    return "";
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setFormError("");
    setSuccessMessage("");

    const validationError = validateForm();
    if (validationError) {
      setFormError(validationError);
      return;
    }

    const payload: MarkAttendancePayload = {
      employee_id: form.employee_id.trim(),
      date: form.date,
      status: form.status as AttendanceStatus,
    };

    const result = await onSubmit(payload);

    if (!result.success) {
      setFormError(result.message);
      return;
    }

    setSuccessMessage(result.message);
    setForm(initialFormState);
  };

  return (
    <section className="attendance-form-card">
      <div className="attendance-form-card__header">
        <h2>Mark Attendance</h2>
        <p>Record daily attendance for an employee.</p>
      </div>

      <form className="attendance-form" onSubmit={handleSubmit}>
        <div className="attendance-form__grid">
          <div className="attendance-form__field">
            <label htmlFor="attendance_employee_id">Employee ID</label>
            <input
              id="attendance_employee_id"
              name="employee_id"
              value={form.employee_id}
              onChange={handleInputChange}
              placeholder="EMP001"
            />
          </div>

          <div className="attendance-form__field">
            <label htmlFor="attendance_date">Date</label>
            <input
              id="attendance_date"
              name="date"
              type="date"
              value={form.date}
              onChange={handleInputChange}
            />
          </div>

          <div className="attendance-form__field attendance-form__field--full">
            <label htmlFor="attendance_status">Status</label>
            <select
              id="attendance_status"
              name="status"
              value={form.status}
              onChange={handleInputChange}
            >
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
            </select>
          </div>
        </div>

        {formError ? (
          <div className="attendance-form__message attendance-form__message--error">
            {formError}
          </div>
        ) : null}

        {successMessage ? (
          <div className="attendance-form__message attendance-form__message--success">
            {successMessage}
          </div>
        ) : null}

        <div className="attendance-form__actions">
          <button
            className="attendance-form__submit"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Saving..." : "Mark Attendance"}
          </button>
        </div>
      </form>
    </section>
  );
}
