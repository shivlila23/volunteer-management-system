// A temporary page to confirm that the frontend can talk to the backend.
// We will replace it with the real Home page in a later stage.
import { useEffect, useState } from "react";
import api from "../services/api.js";

function SetupCheck() {
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/health")
      .then((res) => setMessage(res.data.message))
      .catch(() => setError("Cannot reach the backend. Is it running on port 5000?"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container py-5">
      <div className="card shadow-sm card-hover mx-auto" style={{ maxWidth: 600 }}>
        <div className="card-body text-center p-4">
          <i className="bi bi-heart-fill fs-1" style={{ color: "var(--green)" }}></i>
          <h1 className="h3 mt-3">NGO Volunteer Management System</h1>
          <p className="text-muted">Stage 1: Setup check</p>

          {loading && (
            <div className="spinner-border text-success" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          )}
          {message && <div className="alert alert-success mb-0">Backend says: {message}</div>}
          {error && <div className="alert alert-danger mb-0">{error}</div>}
        </div>
      </div>
    </div>
  );
}

export default SetupCheck;
