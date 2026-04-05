import { useEffect, useState, useCallback } from "react";
import { apiGet, apiPost } from "../services/api";
import RequestTable from "../components/requests/RequestTable";
import RequestModal from "../components/requests/RequestModal";
import "../styles/requests.css";

export default function RequestsPage() {

  const [requests, setRequests] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadRequests = useCallback(async () => {
    try {
      setLoading(true);
      const res = await apiGet("/requests");
      setRequests(Array.isArray(res) ? res : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRequests();
  }, [loadRequests]);

  const handleCreate = async (formData) => {
    try {
      setCreating(true);
      await apiPost("/requests", formData);
      setIsOpen(false);
      await loadRequests();
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="container requests-page">

      <div className="requests-header">
        <h1 className="page-title">Request Management</h1>
        <button
          className="new-request-btn"
          onClick={() => setIsOpen(true)}
        >
          + New Request
        </button>
      </div>

      <div className="requests-card">
        {loading ? (
          <div className="empty-state">Loading...</div>
        ) : (
          <RequestTable requests={requests} />
        )}
      </div>

      {isOpen && (
        <RequestModal
          onClose={() => setIsOpen(false)}
          onSubmit={handleCreate}
          creating={creating}
        />
      )}
    </div>
  );
}