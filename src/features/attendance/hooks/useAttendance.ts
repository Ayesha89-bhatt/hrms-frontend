import { useCallback, useEffect, useState } from "react";
import {
  fetchAttendance,
  fetchAttendanceByEmployee,
  markAttendance,
} from "../services/attendanceService";
import type {
  AttendanceRecord,
  MarkAttendancePayload,
} from "../types/attendance.types";

export function useAttendance() {
  const [attendanceRecords, setAttendanceRecords] = useState<
    AttendanceRecord[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [activeDateFilter, setActiveDateFilter] = useState("");
  const [activeEmployeeFilter, setActiveEmployeeFilter] = useState("");

  const loadAttendance = useCallback(async (date?: string) => {
    try {
      setIsLoading(true);
      setError("");
      const data = await fetchAttendance(date);
      setAttendanceRecords(data);
      setActiveDateFilter(date || "");
      setActiveEmployeeFilter("");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to fetch attendance.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAttendance();
  }, [loadAttendance]);

  const handleMarkAttendance = async (payload: MarkAttendancePayload) => {
    try {
      setIsSubmitting(true);
      setError("");
      await markAttendance(payload);

      if (activeEmployeeFilter) {
        const employeeData =
          await fetchAttendanceByEmployee(activeEmployeeFilter);
        setAttendanceRecords(employeeData);
      } else {
        const data = await fetchAttendance(activeDateFilter || undefined);
        setAttendanceRecords(data);
      }

      return { success: true, message: "Attendance marked successfully." };
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to mark attendance.";
      return { success: false, message };
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFilterByDate = async (date: string) => {
    try {
      setIsLoading(true);
      setError("");
      const data = await fetchAttendance(date || undefined);
      setAttendanceRecords(data);
      setActiveDateFilter(date);
      setActiveEmployeeFilter("");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to filter attendance.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilterByEmployee = async (employeeId: string) => {
    try {
      if (!employeeId.trim()) {
        await loadAttendance(activeDateFilter || undefined);
        return;
      }

      setIsLoading(true);
      setError("");
      const data = await fetchAttendanceByEmployee(employeeId.trim());
      setAttendanceRecords(data);
      setActiveEmployeeFilter(employeeId.trim());
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Failed to fetch employee attendance.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const clearFilters = async () => {
    await loadAttendance();
  };

  return {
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
  };
}
