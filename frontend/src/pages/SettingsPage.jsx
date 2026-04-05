import { useEffect, useState } from "react";
import { apiGet, apiPut } from "../services/api";
import "../styles/settings.css";

export default function SettingsPage() {
  const [user, setUser] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const data = await apiGet("/me");
    setUser(data);
  };

  const handleSave = async () => {
    try {
      setSaving(true);

      await apiPut("/user", {
        name: user.name,
        department: user.department,
      });

      alert("Saved successfully!");
    } finally {
      setSaving(false);
    }
  };

  if (!user) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <div className="settings-page">
        <h1 className="page-title">Settings / Profile</h1>

        <div className="settings-card">
          <h2 className="section-title">User Information</h2>

          <div className="profile-grid">
            {/* Name */}
            <div className="input-group">
              <label>Name</label>
              <input
                value={user.name ?? ""}
                onChange={(e) =>
                  setUser({ ...user, name: e.target.value })
                }
              />
            </div>

            {/* Email (readonly) */}
            <div className="input-group">
              <label>Email</label>
              <input
                value={user.email}
                disabled
              />
            </div>

            {/* Department */}
            <div className="input-group">
              <label>Department</label>
              <input
                value={user.department ?? ""}
                onChange={(e) =>
                  setUser({ ...user, department: e.target.value })
                }
              />
            </div>
          </div>
        </div>

        <div className="settings-footer">
          <button
            className="primary-btn"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}