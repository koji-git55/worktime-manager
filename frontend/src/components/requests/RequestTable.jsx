export default function RequestTable({ requests = [] }) {

  const formatDate = (d) =>
    d ? new Date(d).toLocaleDateString() : "-";

  const formatTime = (t) =>
    t ? t.slice(0, 5) : "-";

  const statusLabel = (status) => {
    switch (status) {
      case "approved":
        return "Approved";
      case "rejected":
        return "Rejected";
      default:
        return "Pending";
    }
  };

  if (!requests.length) {
    return <div>No requests submitted yet.</div>;
  }

  return (
    <>
      <h2 className="section-title">Request History</h2>

      <table className="table">
        <thead>
          <tr>
            <th>Requested At</th>
            <th>Target Date</th>
            <th>Clock In</th>
            <th>Clock Out</th>
            <th>Reason</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {requests.map((req) => (
            <tr key={req.id}>
              <td>{formatDate(req.createdAt)}</td>
              <td>{formatDate(req.date)}</td>
              <td>{formatTime(req.details?.startTime)}</td>
              <td>{formatTime(req.details?.endTime)}</td>
              <td>{req.details?.reason}</td>
              <td>
                <span
                  className={`status-badge status-${(req.status ?? "pending").toLowerCase()}`}
                >
                  {(req.status ?? "pending").toUpperCase()}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}