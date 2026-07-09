import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function LogInteraction() {

  // -----------------------------
  // Interaction Form States
  // -----------------------------

  const [doctorName, setDoctorName] = useState("");
  const [hospital, setHospital] = useState("");
  const [product, setProduct] = useState("");
  const [outcome, setOutcome] = useState("");
  const [followUp, setFollowUp] = useState("");
  const [notes, setNotes] = useState("");

  // -----------------------------
  // AI Assistant States
  // -----------------------------

  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [toolUsed, setToolUsed] = useState("");
  const toolNames = {
    log_interaction: "📝 Log Interaction",
    edit_interaction: "✏️ Edit Interaction",
    summary: "📄 Visit Summary",
    followup: "📅 Follow-up Planner",
    recommend: "💊 Product Recommendation",
  };

  // -----------------------------
  // Save Interaction
  // -----------------------------

  const saveInteraction = async () => {

    try {

      const res = await api.post("/interaction/", {

        doctor_name: doctorName,
        interaction_type: "Doctor Visit",
        products_discussed: product,
        outcome: outcome,
        notes: notes,
        follow_up: followUp,

      });

      console.log(res.data);

      alert("Interaction saved successfully!");

      setDoctorName("");
      setHospital("");
      setProduct("");
      setOutcome("");
      setFollowUp("");
      setNotes("");
      setMessage("");
      setResponse("");

    } catch (error) {

      console.error(error);

      alert("Failed to save interaction.");

    }

  };

  // -----------------------------
  // AI Chat
  // -----------------------------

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
      setToolUsed(res.data.tool || "");

      if (res.data.data) {

        setDoctorName(res.data.data.doctor_name || doctorName);
        setHospital(res.data.data.hospital || hospital);
        setProduct(res.data.data.product || product);
        setOutcome(res.data.data.outcome || outcome);
        setFollowUp(res.data.data.follow_up || followUp);
      }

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

          <h2 style={{ color: "#2563EB" }}>
            📝 Log Interaction
          </h2>

          <p style={{ color: "#666" }}>
            Describe the interaction using AI. The extracted information
            automatically fills the interaction form.
          </p>

          <div
            style={{
              display: "flex",
              gap: "30px",
              alignItems: "flex-start",
            }}
          >
    

{/* ================= LEFT PANEL ================= */}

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
                📋 Interaction Details
              </h3>

              <input
                type="text"
                placeholder="Doctor Name"
                value={doctorName}
                readOnly
                style={{
                  width: "100%",
                  padding: "10px",
                  marginBottom: "12px",
                  boxSizing: "border-box",
                }}
              />

              <input
                type="text"
                placeholder="Hospital"
                value={hospital}
                readOnly
                style={{
                  width: "100%",
                  padding: "10px",
                  marginBottom: "12px",
                  boxSizing: "border-box",
                }}
              />

              <input
                type="text"
                placeholder="Product Discussed"
                value={product}
                readOnly
                style={{
                  width: "100%",
                  padding: "10px",
                  marginBottom: "12px",
                  boxSizing: "border-box",
                }}
              />

              <input
                type="text"
                placeholder="Outcome"
                value={outcome}
                readOnly
                style={{
                  width: "100%",
                  padding: "10px",
                  marginBottom: "12px",
                  boxSizing: "border-box",
                }}
              />

              <input
                type="text"
                placeholder="Follow-up"
                value={followUp}
                readOnly
                style={{
                  width: "100%",
                  padding: "10px",
                  marginBottom: "12px",
                  boxSizing: "border-box",
                }}
              />

              <textarea
                rows="5"
                placeholder="Interaction Notes"
                value={notes}
                readOnly
                style={{
                  width: "100%",
                  padding: "10px",
                  marginBottom: "15px",
                  boxSizing: "border-box",
                }}
              />

              <button
                onClick={saveInteraction}
                style={{
                  width: "100%",
                  background: "#2563EB",
                  color: "white",
                  border: "none",
                  padding: "12px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: "bold",
                }}
              >
                💾 Save Interaction
              </button>

            </div>

            {/* ================= RIGHT PANEL ================= */}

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
                🤖 AI Assistant
              </h3>

              <p style={{ color: "#666" }}>
                Describe your interaction naturally. The AI will extract
                the details and automatically fill the form.
              </p>

              <textarea
                rows="10"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={`Example:
                  Today I met Dr Ravi at Apollo Hospital.
                  We discussed Medicine A.
                  The doctor was interested in the product.
                  He requested sample packs.
                  Please follow up next Monday.`}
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
                  fontSize: "16px",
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
                  marginTop: "25px",
                  background: "#F8FAFC",
                  padding: "20px",
                  borderRadius: "10px",
                  border: "1px solid #E5E7EB",
                }}
              >
                <h3 style={{ marginTop: 0 }}>
                  AI Response
                </h3>

                <pre
                  style={{
                    whiteSpace: "pre-wrap",
                    wordBreak: "break-word",
                    margin: 0,
                    fontSize: "14px",
                  }}
                >
                  {response || "AI response will appear here..."}
                </pre>

                {toolUsed && (
                  <div
                    style={{
                      marginTop: "15px",
                      padding: "10px",
                      background: "#DBEAFE",
                      borderRadius: "8px",
                      color: "#1E3A8A",
                      fontWeight: "bold",
                    }}
                  >
                    {toolUsed && (
                      <div
                        style={{
                          marginTop: "15px",
                          padding: "12px",
                          background: "#EEF6FF",
                          border: "1px solid #2563EB",
                          borderRadius: "8px",
                          color: "#2563EB",
                          fontWeight: "bold",
                        }}
                      >
                        Active LangGraph Tool:
                        <br />
                        {toolNames[toolUsed] || toolUsed}
                      </div>
                    )}
                  </div>
                )}

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default LogInteraction;