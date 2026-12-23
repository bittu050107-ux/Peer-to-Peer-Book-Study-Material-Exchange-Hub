import { Link, Navigate } from "react-router-dom";

function DashboardPage() {
  const token = localStorage.getItem("access_token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div
      style={{
        minHeight: "80vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px 20px",
        background: "#f5f7fb",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "520px",
          padding: "35px",
          background: "#ffffff",
          borderRadius: "14px",
          boxShadow: "0 5px 25px rgba(0, 0, 0, 0.08)",
          textAlign: "center",
        }}
      >
        <h1 style={{ color: "#1e293b", marginBottom: "10px" }}>Dashboard</h1>
        <p style={{ color: "#64748b", marginBottom: "20px" }}>
          You are logged in to the Book &amp; Study Material Exchange Hub.
        </p>
        <Link
          to="/"
          style={{
            color: "#2563eb",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default DashboardPage;
