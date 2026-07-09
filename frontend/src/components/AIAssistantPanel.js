import { useState } from "react";
import api from "../services/api";

function AIAssistantPanel({
  title = "🤖 AI Assistant",
  placeholder = "Ask the AI...",
  onDataExtracted,
}) {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) {
      alert("Please enter a message.");
      return;
    }

    setLoading(true);

    try {
      const res = await api.post("/chat/", {
        message: message,
      });

      setResponse(res.data.response);

      if (onDataExtracted && res.data.data) {
        onDataExtracted(res.data.data);
      }
    } catch (error) {
      console.error(error);
      alert("Unable to connect to AI backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        flex: 1,
        background: "#ffffff",
        padding: "25px",
        borderRadius: "10px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h3 style={{ color: "#2563EB" }}>
        {title}
      </h3>

      <p style={{ color: "#666" }}>
        Use natural language to interact with the CRM.
      </p>

      <textarea
        rows="10"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder={placeholder}
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          boxSizing: "border-box",
          resize: "vertical",
        }}
      />

      <br />
      <br />

      <button
        onClick={sendMessage}
        disabled={loading}
        style={{
          width: "100%",
          background: "#2563EB",
          color: "white",
          border: "none",
          padding: "12px",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        {loading ? "Thinking..." : "🤖 Ask AI"}
      </button>

      <button
        onClick={() => {
          setMessage("");
          setResponse("");
        }}
        style={{
          width: "100%",
          marginTop: "10px",
          background: "#6B7280",
          color: "white",
          border: "none",
          padding: "12px",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Clear
      </button>

      <div
        style={{
          marginTop: "20px",
          background: "#F8FAFC",
          padding: "20px",
          borderRadius: "10px",
          border: "1px solid #E5E7EB",
        }}
      >
        <h3>AI Response</h3>

        <pre
          style={{
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
            margin: 0,
          }}
        >
          {response || "AI response will appear here..."}
        </pre>
      </div>
    </div>
  );
}

export default AIAssistantPanel;