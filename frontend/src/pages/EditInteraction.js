import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function EditInteraction() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [doctorName, setDoctorName] = useState("");
  const [interactionType, setInteractionType] = useState("");
  const [product, setProduct] = useState("");
  const [outcome, setOutcome] = useState("");
  const [notes, setNotes] = useState("");
  const [followUp, setFollowUp] = useState("");

  useEffect(() => {
    loadInteraction();
  }, []);

  const loadInteraction = async () => {
    try {
      const res = await api.get("/interaction/");

      const interaction = res.data.find(
        (item) => item.id === Number(id)
      );

      if (!interaction) {
        alert("Interaction not found");
        return;
      }

      setDoctorName(interaction.doctor_name);
      setInteractionType(interaction.interaction_type);
      setProduct(interaction.products_discussed);
      setOutcome(interaction.outcome);
      setNotes(interaction.notes);
      setFollowUp(interaction.follow_up);

    } catch (error) {
      console.error(error);
      alert("Failed to load interaction.");
    }
  };

  const updateInteraction = async () => {
    try {
      await api.put(`/interaction/${id}`, {
        doctor_name: doctorName,
        interaction_type: interactionType,
        products_discussed: product,
        outcome: outcome,
        notes: notes,
        follow_up: followUp,
      });

      alert("Interaction updated successfully!");

      navigate("/interactions");

    } catch (error) {
      console.error(error);
      alert("Failed to update interaction.");
    }
  };

  return (
    <div>
      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={{ padding: "30px", flex: 1 }}>
        <h2>✏️ Edit Interaction</h2>

        <hr />

        <div
            style={{
                background: "#ffffff",
                padding: "20px",
                borderRadius: "10px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                maxWidth: "700px",
            }}
        >

            <input
                type="text"
                placeholder="Doctor Name"
                value={doctorName}
                onChange={(e) => setDoctorName(e.target.value)}
                style={{
                width: "100%",
                boxSizing: "border-box",
                padding: "10px",
                marginBottom: "10px",
                }}
            />

            <input
                type="text"
                placeholder="Interaction Type"
                value={interactionType}
                onChange={(e) => setInteractionType(e.target.value)}
                style={{
                width: "100%",
                boxSizing: "border-box",
                padding: "10px",
                marginBottom: "10px",
                }}
            />

            <input
                type="text"
                placeholder="Product"
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                style={{
                width: "100%",
                boxSizing: "border-box",
                padding: "10px",
                marginBottom: "10px",
                }}
            />

            <input
                type="text"
                placeholder="Outcome"
                value={outcome}
                onChange={(e) => setOutcome(e.target.value)}
                style={{
                width: "100%",
                boxSizing: "border-box",
                padding: "10px",
                marginBottom: "10px",
                }}
            />

            <textarea
                placeholder="Notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows="4"
                style={{
                width: "100%",
                boxSizing: "border-box",
                padding: "10px",
                marginBottom: "10px",
                }}
            />

            <input
                type="text"
                placeholder="Follow Up"
                value={followUp}
                onChange={(e) => setFollowUp(e.target.value)}
                style={{
                width: "100%",
                boxSizing: "border-box",
                padding: "10px",
                marginBottom: "20px",
                }}
            />

            <button
                onClick={updateInteraction}
                style={{
                background: "#2563EB",
                color: "white",
                border: "none",
                padding: "10px 20px",
                borderRadius: "8px",
                cursor: "pointer",
                }}
            >
                Update Interaction
            </button>

            </div>
        </div>
      </div>
    </div>
  );
}

export default EditInteraction;