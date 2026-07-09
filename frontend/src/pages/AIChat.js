import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function AIChat() {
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
    } catch (error) {
      console.error(error);
      alert("Unable to connect to AI backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={{ flex: 1, padding: "30px" }}>
          <h2 style={{ color: "#2563EB" }}>🤖 AI Assistant</h2>

          <p style={{ color: "#666" }}>
            Ask the AI about doctor interactions or test the extraction model.
          </p>

          <textarea
            rows="8"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Example:
Today I met Dr Ravi at Apollo Hospital.
We discussed Medicine A.
He requested sample packs.
Follow up next Monday."
            style={{
              width: "100%",
              maxWidth: "700px",
              padding: "15px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              fontSize: "15px",
            }}
          />

          <br />
          <br />

          <button
            onClick={sendMessage}
            disabled={loading}
            style={{
              background: "#2563EB",
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            {loading ? "Thinking..." : "Ask AI"}
          </button>

          <div
            style={{
              marginTop: "25px",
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
                margin: 0,
              }}
            >
              {response}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AIChat;