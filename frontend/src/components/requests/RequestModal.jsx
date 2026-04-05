import { useState, useMemo } from "react";

export default function RequestModal({ onClose, onSubmit, creating }) {

  const today = new Date().toISOString().split("T")[0];
  const [form, setForm] = useState({
    target_date: today,
    in_hour: "09",
    in_min: "00",
    out_hour: "18",
    out_min: "00",
    reason: "",
  });

  const [error, setError] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const hours = useMemo(() => {
    return Array.from({ length: 24 }, (_, i) =>
      String(i).padStart(2, "0")
    );
  }, []);

  const minutes = ["00", "15", "30", "45"];
  const validate = () => {
    if (!form.target_date) return "Target date is required.";
    if (!form.reason.trim()) return "Reason is required.";

    const inTime = `${form.in_hour}:${form.in_min}`;
    const outTime = `${form.out_hour}:${form.out_min}`;

    if (outTime <= inTime) {
      return "Clock out must be later than clock in.";
    }

    return null;
  };
  const handleSubmit = () => {
    setSubmitted(true);

    const err = validate();
    if (err) {
      setError(err);
      return;
    }

    setError(null);

    onSubmit({
      target_date: form.target_date,
      requested_clock_in: `${form.in_hour}:${form.in_min}:00`,
      requested_clock_out: `${form.out_hour}:${form.out_min}:00`,
      reason: form.reason.trim(),
    });
  };

  return (
    <div className="modal-overlay" onClick={() => !creating && onClose()}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>

        <h3 className="modal-title">Create New Request</h3>

        {submitted && error && (
          <div className="form-error">{error}</div>
        )}

        {/* Date */}
        <input
          type="date"
          min={today}
          value={form.target_date}
          onChange={(e) => {
            const value = e.target.value;
            setForm(prev => ({
              ...prev,
              target_date: value
            }));
            if (submitted) setError(null);
          }}
        />

        {/* Clock In */}
        <div className="time-row">
          <label className="time-label">Clock In</label>
          <div className="time-group">
            <select
              value={form.in_hour}
              onChange={(e) => {
                const value = e.target.value;
                setForm(prev => ({
                  ...prev,
                  in_hour: value
                }));
                if (submitted) setError(null);
              }}
            >
              {hours.map((h) => (
                <option key={h} value={h}>{h}</option>
              ))}
            </select>

            <span className="time-separator">:</span>

            <select
              value={form.in_min}
              onChange={(e) => {
                const value = e.target.value;
                setForm(prev => ({
                  ...prev,
                  in_min: value
                }));
                if (submitted) setError(null);
              }}
            >
              {minutes.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Clock Out */}
        <div className="time-row">
          <label className="time-label">Clock Out</label>
          <div className="time-group">
            <select
              value={form.out_hour}
              onChange={(e) => {
                const value = e.target.value;
                setForm(prev => ({
                  ...prev,
                  out_hour: value
                }));
                if (submitted) setError(null);
              }}
            >
              {hours.map((h) => (
                <option key={h} value={h}>{h}</option>
              ))}
            </select>

            <span className="time-separator">:</span>

            <select
              value={form.out_min}
              onChange={(e) => {
                const value = e.target.value;
                setForm(prev => ({
                  ...prev,
                  out_min: value
                }));
                if (submitted) setError(null);
              }}
            >
              {minutes.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Reason */}
        <textarea
          placeholder="Reason"
          value={form.reason}
          onChange={(e) => {
            const value = e.target.value;
            setForm(prev => ({
              ...prev,
              reason: value
            }));
            if (submitted) setError(null);
          }}
        />

        <div className="modal-actions">
          <button disabled={creating} onClick={onClose}>
            Cancel
          </button>

          <button disabled={creating} onClick={handleSubmit}>
            {creating ? "Submitting..." : "Submit"}
          </button>
        </div>
      </div>
    </div>
  );
}