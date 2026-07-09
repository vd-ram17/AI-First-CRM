import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import AIAssistantPanel from "../components/AIAssistantPanel";
import api from "../services/api";

function Interactions() {
  const [interactions, setInteractions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchInteractions();
  }, []);

  const fetchInteractions = async () => {
    try {
      const res = await api.get("/interaction/");
      setInteractions(res.data);
    } catch (error) {
      console.error(error);
      alert("Failed to load interactions.");
    }
  };

  const deleteInteraction = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this interaction?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/interaction/${id}`);

      alert("Interaction deleted successfully!");

      fetchInteractions();
    } catch (error) {
      console.error(error);
      alert("Failed to delete interaction.");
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
              <h2>📄 Saved Interactions</h2>

              <hr />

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
                    <th>ID</th>
                    <th>Doctor</th>
                    <th>Type</th>
                    <th>Product</th>
                    <th>Outcome</th>
                    <th>Follow-up</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {interactions.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.doctor_name}</td>
                      <td>{item.interaction_type}</td>
                      <td>{item.products_discussed}</td>
                      <td>{item.outcome}</td>
                      <td>{item.follow_up}</td>

                      <td>
                        <button
                          onClick={() =>
                            navigate(`/interaction/edit/${item.id}`)
                          }
                          style={{
                            background: "#2563EB",
                            color: "white",
                            border: "none",
                            padding: "6px 12px",
                            borderRadius: "6px",
                            cursor: "pointer",
                            marginRight: "8px",
                          }}
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => deleteInteraction(item.id)}
                          style={{
                            background: "#DC2626",
                            color: "white",
                            border: "none",
                            padding: "6px 12px",
                            borderRadius: "6px",
                            cursor: "pointer",
                          }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* RIGHT PANEL */}
            <div style={{ flex: 1 }}>
              <AIAssistantPanel
                title="🤖 Interaction Assistant"
                placeholder="Ask AI about saved interactions..."
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Interactions;