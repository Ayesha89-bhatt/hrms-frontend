import { useEffect, useState } from "react";
import SummaryCard from "../components/SummaryCard";
import { fetchDashboardSummary } from "../services/dashboardService";
import type { DashboardSummary } from "../types/dashboard.types";
import "../dashboard.css";

export default function DashboardPage() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadSummary = async () => {
      try {
        setIsLoading(true);
        setError("");
        const data = await fetchDashboardSummary();
        setSummary(data);
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Failed to fetch dashboard summary.";
        setError(message);
      } finally {
        setIsLoading(false);
      }
    };

    void loadSummary();
  }, []);

  return (
    <section className="dashboard-page">
      <div className="dashboard-page__hero">
        <div className="dashboard-page__hero-content">
          <h1>Dashboard</h1>
          <p>
            Welcome to HRMS Lite. Review employee count and today’s attendance
            summary in one place.
          </p>
        </div>
      </div>

      {isLoading ? (
        <section className="dashboard-page__state-card">
          <h2>Loading dashboard...</h2>
          <p>Please wait while summary data is being fetched.</p>
        </section>
      ) : null}

      {!isLoading && error ? (
        <section className="dashboard-page__state-card dashboard-page__state-card--error">
          <h2>Unable to load dashboard</h2>
          <p>{error}</p>
        </section>
      ) : null}

      {!isLoading && !error && summary ? (
        <>
          <section className="dashboard-page__summary-grid">
            <SummaryCard
              title="Total Employees"
              value={summary.total_employees}
            />
            <SummaryCard
              title="Present Today"
              value={summary.total_present_today}
              tone="success"
            />
            <SummaryCard
              title="Absent Today"
              value={summary.total_absent_today}
              tone="danger"
            />
          </section>

          <section className="dashboard-page__overview">
            <div className="dashboard-page__overview-card">
              <h2>Quick Overview</h2>
              <p>
                This HRMS Lite dashboard helps the admin quickly monitor active
                workforce size and daily attendance status.
              </p>

              <div className="dashboard-page__overview-list">
                <div className="dashboard-page__overview-item">
                  <span>Total Employees</span>
                  <strong>{summary.total_employees}</strong>
                </div>

                <div className="dashboard-page__overview-item">
                  <span>Present Today</span>
                  <strong>{summary.total_present_today}</strong>
                </div>

                <div className="dashboard-page__overview-item">
                  <span>Absent Today</span>
                  <strong>{summary.total_absent_today}</strong>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : null}
    </section>
  );
}
