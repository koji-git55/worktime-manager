import { useEffect, useState, useCallback } from "react";
import { apiGet, apiPost } from "../services/api";
import "../styles/dashboard.css";

export default function DashboardPage() {
  const [attendance, setAttendance] = useState(null);
  const [now, setNow] = useState(new Date());
  const [loading, setLoading] = useState(true);
  const [punching, setPunching] = useState(false);
  const [error, setError] = useState(null);

  const loadToday = useCallback(async () => {
    try {
      setLoading(true);
      const data = await apiGet("/attendance/today");
      setAttendance(data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Failed to load attendance data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadToday();
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, [loadToday]);

  const handlePunch = async (type) => {
    try {
      setPunching(true);
      const data = await apiPost("/attendance/punch", { type });
      setAttendance(data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Punch action failed.");
    } finally {
      setPunching(false);
    }
  };

  const formatDate = (date) =>
    date.toLocaleDateString("ja-JP", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });

  const formatTime = (date) =>
    date.toLocaleTimeString("ja-JP", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

  const formatDateTime = (isoString) => {
    if (!isoString) return "--:--";

    const date = new Date(isoString);

    return date.toLocaleTimeString("ja-JP", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="dashboard">
        <div className="container">
          <div className="loading">Loading attendance...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard">
        <div className="container">
          <div className="error-message">{error}</div>
        </div>
      </div>
    );
  }

  if (!attendance) return null;

  return (
    <div className="dashboard">
      <div className="container">

        <h2 className="page-title">Dashboard</h2>

        {/* ===== CLOCK HEADER ===== */}
        <div className="clock-card">
          <div className="clock-date">
            {formatDate(now)}
          </div>

          <div className="clock-time">
            {formatTime(now)}
          </div>

          <div
            className={`status-badge dashboard-status status-${attendance.status}`}
          >
            {attendance.status}
          </div>
        </div>

        {/* ===== ACTION BUTTONS ===== */}
        <div className="action-buttons">
          <button
            className="action-btn btn-blue"
            onClick={() => handlePunch("clock_in")}
            disabled={attendance.status !== "idle" || punching}
          >
            Clock In
          </button>

          <button
            className="action-btn btn-gray"
            onClick={() => handlePunch("break_start")}
            disabled={attendance.status !== "working" || punching}
          >
            Start Break
          </button>

          <button
            className="action-btn btn-gray"
            onClick={() => handlePunch("break_end")}
            disabled={attendance.status !== "break" || punching}
          >
            End Break
          </button>

          <button
            className="action-btn btn-red"
            onClick={() => handlePunch("clock_out")}
            disabled={
              attendance.status === "idle" ||
              attendance.status === "finished" ||
              punching
            }
          >
            Clock Out
          </button>
        </div>

        {/* ===== LOWER SECTION ===== */}
        <div className="dashboard-grid">

          {/* SUMMARY */}
          <div className="card main-summary">
            <h3>Today's Attendance</h3>

            <div className="summary-box">
              <div className="summary-item">
                <p className="label">Clock In</p>
                <p className="value">
                  {formatDateTime(attendance.startTime)}
                </p>
              </div>

              <div className="summary-item">
                <p className="label">Clock Out</p>
                <p className="value">
                  {formatDateTime(attendance.endTime)}
                </p>
              </div>

              <div className="summary-item">
                <p className="label">Break Total</p>
                <p className="value">
                  {attendance.breakTimeTotal ?? 0} min
                </p>
              </div>

              <div className="summary-item">
                <p className="label">Status</p>
                <p className="value">
                  {attendance.status}
                </p>
              </div>
            </div>
          </div>

          {/* TIMELINE */}
          <div className="card timeline-card">
            <h3>Timeline</h3>
            <div className="timeline-empty">
              No Data
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}