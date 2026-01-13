import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AdminWarnings.css";

export default function AdminWarnings() {
  const [warnings, setWarnings] = useState([]); 

  // Load warnings every 2 seconds (LIVE)
  useEffect(() => {
    const load = async () => {
      const res = await axios.get("/api/student/warnings-list");
      setWarnings(res.data);
    };

    load();
    const interval = setInterval(load, 2000);

    return () => clearInterval(interval);
  }, []);

  // Force end exam
  const forceEnd = async (user_id) => {
    await axios.post("/api/student/force-end", { user_id });
    alert("Exam force-ended!");
  };

  // Clear all warnings
  const clearWarnings = async () => {
    await axios.delete("/api/student/warnings/clear");
    alert("Warnings cleared!");
  };

  return (
    <div className="warnings-container">
      <h2>⚠ Live Student Warnings</h2>

      <button className="clear-btn" onClick={clearWarnings}>
        Clear All Warnings
      </button>

      <table className="warning-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Email</th>
            <th>Reason</th>
            <th>Time</th>
            <th>Force End</th>
          </tr>
        </thead>

        <tbody>
          {warnings.map((w) => (
            <tr key={w.id}>
              <td>{w.name}</td>
              <td>{w.email}</td>
              <td>{w.reason}</td>
              <td>{new Date(w.created_at).toLocaleTimeString()}</td>

              <td>
                <button
                  className="force-btn"
                  onClick={() => forceEnd(w.user_id)}
                >
                  End Exam
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
