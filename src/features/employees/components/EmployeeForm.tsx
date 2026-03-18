import { useState } from "react";
import type {
  CreateEmployeePayload,
  EmployeeFormState,
} from "../types/employee.types";
import "./employee-form.css";

interface EmployeeFormProps {
  isSubmitting: boolean;
  onSubmit: (
    payload: CreateEmployeePayload,
  ) => Promise<{ success: boolean; message: string }>;
}

const initialFormState: EmployeeFormState = {
  employee_id: "",
  full_name: "",
  email: "",
  department: "",
};

export default function EmployeeForm({
  isSubmitting,
  onSubmit,
}: EmployeeFormProps) {
  const [form, setForm] = useState<EmployeeFormState>(initialFormState);
  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    if (!form.employee_id.trim()) return "Employee ID is required.";
    if (!form.full_name.trim()) return "Full name is required.";
    if (!form.email.trim()) return "Email is required.";
    if (!form.department.trim()) return "Department is required.";

    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(form.email)) return "Enter a valid email address.";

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

    const payload: CreateEmployeePayload = {
      employee_id: form.employee_id.trim(),
      full_name: form.full_name.trim(),
      email: form.email.trim(),
      department: form.department.trim(),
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
    <section className="employee-form-card">
      <div className="employee-form-card__header">
        <h2>Add Employee</h2>
        <p>Create a new employee record for HRMS Lite.</p>
      </div>

      <form className="employee-form" onSubmit={handleSubmit}>
        <div className="employee-form__grid">
          <div className="employee-form__field">
            <label htmlFor="employee_id">Employee ID</label>
            <input
              id="employee_id"
              name="employee_id"
              value={form.employee_id}
              onChange={handleChange}
              placeholder="EMP001"
            />
          </div>

          <div className="employee-form__field">
            <label htmlFor="full_name">Full Name</label>
            <input
              id="full_name"
              name="full_name"
              value={form.full_name}
              onChange={handleChange}
              placeholder="Test Employee"
            />
          </div>

          <div className="employee-form__field">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="testing@example.com"
            />
          </div>

          <div className="employee-form__field">
            <label htmlFor="department">Department</label>
            <input
              id="department"
              name="department"
              value={form.department}
              onChange={handleChange}
              placeholder="Engineering"
            />
          </div>
        </div>

        {formError ? (
          <div className="employee-form__message employee-form__message--error">
            {formError}
          </div>
        ) : null}

        {successMessage ? (
          <div className="employee-form__message employee-form__message--success">
            {successMessage}
          </div>
        ) : null}

        <div className="employee-form__actions">
          <button
            className="employee-form__submit"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Saving..." : "Add Employee"}
          </button>
        </div>
      </form>
    </section>
  );
}
