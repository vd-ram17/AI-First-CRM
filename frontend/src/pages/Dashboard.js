import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import api from "../services/api";
import AIAssistantPanel from "../components/AIAssistantPanel";

function Dashboard() {
  const [doctorCount, setDoctorCount] = useState(0);
  const [interactionCount, setInteractionCount] = useState(0);
  const [chatCount] = useState(0);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const doctors = await api.get("/hcp/");
      const interactions = await api.get("/interaction/");

      setDoctorCount(doctors.data.length);
      setInteractionCount(interactions.data.length);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={{ flex: 1, padding: "30px" }}>
          <div
            style={{
              display: "flex",
              gap: "30px",
              alignItems: "flex-start",
            }}
          >
            {/* LEFT PANEL */}
            <div style={{ flex: 2 }}>
              <h2>🏠 Dashboard</h2>

              <hr />

              <h3>Welcome to AI-First CRM</h3>

              <p>
                This CRM helps medical representatives log interactions with
                Healthcare Professionals using AI-powered workflows.
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "20px",
                  marginTop: "30px",
                  flexWrap: "wrap",
                }}
              >
                <div
                  style={{
                    background: "#4F46E5",
                    color: "white",
                    borderRadius: "12px",
                    padding: "20px",
                    width: "220px",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
                  }}
                >
                  <h3>👨‍⚕️ Doctors</h3>

                  <h1>{doctorCount}</h1>

                  <p>Total Healthcare Professionals</p>
                </div>

                <div
                  style={{
                    background: "#10B981",
                    color: "white",
                    borderRadius: "12px",
                    padding: "20px",
                    width: "220px",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
                  }}
                >
                  <h3>📝 Interactions</h3>

                  <h1>{interactionCount}</h1>

                  <p>Total Logged Interactions</p>
                </div>

                <div
                  style={{
                    background: "#F59E0B",
                    color: "white",
                    borderRadius: "12px",
                    padding: "20px",
                    width: "220px",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
                  }}
                >
                  <h3>🤖 AI Chats</h3>

                  <h1>{chatCount}</h1>

                  <p>AI Conversations</p>
                </div>
              </div>
            </div>

            {/* RIGHT PANEL */}
            <div style={{ flex: 1 }}>
              <AIAssistantPanel
                title="🤖 Dashboard Assistant"
                placeholder="Ask about dashboard statistics..."
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;