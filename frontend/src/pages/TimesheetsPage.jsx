import { useEffect, useState, useCallback } from "react";
import { apiGet } from "../services/api";

export default function TimesheetsPage() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const loadMonthly = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const month = currentMonth.toISOString().slice(0, 7);
      const data = await apiGet(`/attendance/monthly?month=${month}`);

      setRecords(data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load monthly data.");
    } finally {
      setLoading(false);
    }
  }, [currentMonth]);

  useEffect(() => {
    loadMonthly();
  }, [loadMonthly]);

  const totalWorkDays = records.filter(r => r.startTime).length;
  const totalMinutes = records.reduce((sum, r) => {
    if (!r.startTime || !r.endTime) return sum;

    const start = new Date(r.startTime);
    const end = new Date(r.endTime);
    let diff = (end - start) / 60000 - (r.breakTimeTotal ?? 0);
    if (diff < 0) diff = 0;

    return sum + diff;
  }, 0);

  const totalHours = Math.floor(totalMinutes / 60);
  const remainMinutes = Math.floor(totalMinutes % 60);
  const formatMonth = (date) =>
    date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
    });

  const formatDate = (iso) => {
    if (!iso) return "-";

    return new Date(iso).toLocaleDateString("ja-JP", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  };

  const formatTime = (iso) => {
    if (!iso) return "--:--";

    return new Date(iso).toLocaleTimeString("ja-JP", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const changeMonth = (direction) => {
    const newDate = new Date(currentMonth);
    newDate.setMonth(newDate.getMonth() + direction);
    setCurrentMonth(newDate);
  };

  if (loading) {
    return <div className="container">Loading monthly data...</div>;
  }

  if (error) {
    return <div className="container">{error}</div>;
  }

  return (
    <div className="container">
      {/* ===== HEADER ===== */}
      <div className="timesheet-header">
        <h1 className="page-title">Timesheets</h1>

        <div className="month-selector">
          <button onClick={() => changeMonth(-1)}>‹</button>
          <div>{formatMonth(currentMonth)}</div>
          <button onClick={() => changeMonth(1)}>›</button>
        </div>
      </div>

      {/* ===== SUMMARY ===== */}
      <div className="summary-cards">
        <div className="summary-card">
          <div className="summary-label">Work Days</div>
          <div className="summary-value">{totalWorkDays}</div>
        </div>

        <div className="summary-card">
          <div className="summary-label">Total Work Time</div>
          <div className="summary-value">
            {totalHours}h {remainMinutes}m
          </div>
        </div>
      </div>

      {/* ===== TABLE ===== */}
      <div className="timesheet-table-card">
        <div className="section-title">Daily Details</div>

        {records.length === 0 ? (
          <div className="empty-state">
            No records for this month.
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Clock In</th>
                <th>Clock Out</th>
                <th>Break</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {records.map((row) => (
                <tr key={row.id}>
                  <td>{formatDate(row.date)}</td>
                  <td>{formatTime(row.startTime)}</td>
                  <td>{formatTime(row.endTime)}</td>
                  <td>{row.breakTimeTotal ?? 0} min</td>
                  <td>
                    <span className={`table-status-badge status-${row.status}`}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}