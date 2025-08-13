import React from "react";

export default function DashboardSummary({ kredit, status, notif }) {
  return (
    <div className="dashboard-summary">
      <h2>Total Angka Kredit: {kredit}</h2>
      <p>Status Jabatan: {status}</p>
      {notif.length > 0 && (
        <ul>
          {notif.map((n, i) => (
            <li key={i}>{n}</li>
          ))}
        </ul>
      )}
    </div>
  );
}