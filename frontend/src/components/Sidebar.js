import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();

  const menuStyle = (path) => ({
    display: "block",
    padding: "12px 15px",
    marginBottom: "10px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "bold",
    color: location.pathname === path ? "#ffffff" : "#374151",
    backgroundColor:
      location.pathname === path ? "#2563EB" : "transparent",
    transition: "0.3s",
  });

  return (
    <div
      style={{
        width: "220px",
        background: "#f8fafc",
        minHeight: "100vh",
        padding: "20px",
        borderRight: "1px solid #e5e7eb",
        boxShadow: "2px 0 8px rgba(0,0,0,0.05)",
      }}
    >
      <h2
        style={{
          color: "#2563EB",
          marginBottom: "25px",
        }}
      >
        📋 Menu
      </h2>

      <Link to="/" style={menuStyle("/")}>
        🏠 Dashboard
      </Link>

      <Link to="/hcp" style={menuStyle("/hcp")}>
        👨‍⚕️ HCP
      </Link>

      <Link to="/interaction" style={menuStyle("/interaction")}>
        ➕ Log Interaction
      </Link>

      <Link to="/interactions" style={menuStyle("/interactions")}>
        📄 View Interactions
      </Link>

      <Link to="/chat" style={menuStyle("/chat")}>
        🤖 AI Chat
      </Link>

      <Link to="/reports" style={menuStyle("/reports")}>
        📊 Reports
      </Link>
    </div>
  );
}

export default Sidebar;