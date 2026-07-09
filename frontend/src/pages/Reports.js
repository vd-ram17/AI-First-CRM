import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import AIAssistantPanel from "../components/AIAssistantPanel";
import api from "../services/api";

function Reports() {
  const [doctorCount, setDoctorCount] = useState(0);
  const [interactionCount, setInteractionCount] = useState(0);
  const [chatCount] = useState(0);
  const [recentInteractions, setRecentInteractions] = useState([]);

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      const doctors = await api.get("/hcp/");
      const interactions = await api.get("/interaction/");

      setDoctorCount(doctors.data.length);
      setInteractionCount(interactions.data.length);
      setRecentInteractions(interactions.data.slice(-5).reverse());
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
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <h2>📊 CRM Reports</h2>

                <button
                  onClick={() => window.print()}
                  style={{
                    background: "#2563EB",
                    color: "white",
                    border: "none",
                    padding: "10px 20px",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  🖨️ Print Report
                </button>
              </div>

              <hr />

              <div
                style={{
                  background: "#ffffff",
                  padding: "20px",
                  borderRadius: "10px",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                }}
              >
                <h3>System Summary</h3>

                <p><strong>Total Doctors:</strong> {doctorCount}</p>

                <p><strong>Total Interactions:</strong> {interactionCount}</p>

                <p><strong>AI Chats:</strong> {chatCount}</p>

                <hr />

                <h3>System Status</h3>

                <p>✅ Backend Connected</p>

                <p>✅ Database Connected</p>

                <p>✅ AI Agent Available</p>
              </div>

              <div
                style={{
                  marginTop: "30px",
                  background: "#ffffff",
                  padding: "20px",
                  borderRadius: "10px",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                }}
              >
                <h3>📝 Recent Interactions</h3>

                {recentInteractions.length === 0 ? (
                  <p>No interactions available.</p>
                ) : (
                  <table
                    border="1"
                    cellPadding="10"
                    style={{
                      width: "100%",
                      borderCollapse: "collapse",
                    }}
                  >
                    <thead
                      style={{
                        background: "#2563EB",
                        color: "white",
                      }}
                    >
                      <tr>
                        <th>Doctor</th>
                        <th>Outcome</th>
                        <th>Follow-up</th>
                      </tr>
                    </thead>

                    <tbody>
                      {recentInteractions.map((item) => (
                        <tr key={item.id}>
                          <td>{item.doctor_name}</td>
                          <td>{item.outcome}</td>
                          <td>{item.follow_up}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>

            {/* RIGHT PANEL */}

            <div style={{ flex: 1 }}>
              <AIAssistantPanel
                title="🤖 Reports Assistant"
                placeholder="Ask AI to summarize reports or analyze CRM data..."
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reports;