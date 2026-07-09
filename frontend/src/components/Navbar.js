function Navbar() {
  return (
    <div
      style={{
        background: "#1976d2",
        color: "white",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
      }}
    >
      <div>
        <h2
          style={{
            margin: 0,
            fontSize: "24px",
          }}
        >
          🏥 AI-First CRM
        </h2>

        <small
          style={{
            color: "#E3F2FD",
            fontSize: "13px",
          }}
        >
          Healthcare Professional Management System
        </small>
      </div>

      <div
        style={{
          textAlign: "right",
        }}
      >
        <div
          style={{
            fontWeight: "bold",
            fontSize: "16px",
          }}
        >
          👤 Medical Representative
        </div>

        <small
          style={{
            color: "#E3F2FD",
            fontSize: "13px",
          }}
        >
          AI Powered CRM
        </small>
      </div>
    </div>
  );
}

export default Navbar;