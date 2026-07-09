import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import AIAssistantPanel from "../components/AIAssistantPanel";
import api from "../services/api";

function HCP() {
  const [doctorName, setDoctorName] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [hospital, setHospital] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const [hcps, setHcps] = useState([]);

  useEffect(() => {
    loadHCPs();
  }, []);

  const loadHCPs = async () => {
    try {
      const res = await api.get("/hcp/");
      setHcps(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const saveHCP = async () => {
    try {
      await api.post("/hcp/", {
        doctor_name: doctorName,
        specialization,
        hospital,
        city,
        phone,
        email,
      });

      alert("Doctor added successfully!");

      setDoctorName("");
      setSpecialization("");
      setHospital("");
      setCity("");
      setPhone("");
      setEmail("");

      loadHCPs();
    } catch (error) {
      console.error(error);
      alert("Failed to save doctor.");
    }
  };

  const deleteHCP = async (id) => {
    if (!window.confirm("Are you sure you want to delete this doctor?")) return;

    try {
      await api.delete(`/hcp/${id}`);
      alert("Doctor deleted successfully!");
      loadHCPs();
    } catch (error) {
      console.error(error);
      alert("Failed to delete doctor.");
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
              <h2>👨‍⚕️ Healthcare Professionals</h2>

              <hr />

              <div
                style={{
                  background: "#ffffff",
                  padding: "20px",
                  borderRadius: "10px",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                }}
              >
                <h3>Add New Doctor</h3>

                <input
                  type="text"
                  placeholder="Doctor Name"
                  value={doctorName}
                  onChange={(e) => setDoctorName(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    marginBottom: "10px",
                    boxSizing: "border-box",
                  }}
                />

                <input
                  type="text"
                  placeholder="Specialization"
                  value={specialization}
                  onChange={(e) => setSpecialization(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    marginBottom: "10px",
                    boxSizing: "border-box",
                  }}
                />

                <input
                  type="text"
                  placeholder="Hospital"
                  value={hospital}
                  onChange={(e) => setHospital(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    marginBottom: "10px",
                    boxSizing: "border-box",
                  }}
                />

                <input
                  type="text"
                  placeholder="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    marginBottom: "10px",
                    boxSizing: "border-box",
                  }}
                />

                <input
                  type="text"
                  placeholder="Phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    marginBottom: "10px",
                    boxSizing: "border-box",
                  }}
                />

                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    marginBottom: "15px",
                    boxSizing: "border-box",
                  }}
                />

                <button
                  onClick={saveHCP}
                  style={{
                    background: "#2563EB",
                    color: "white",
                    border: "none",
                    padding: "10px 20px",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  Save Doctor
                </button>
              </div>

              <div style={{ marginTop: "30px" }}>
                <h3>Doctor List</h3>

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
                      <th>Specialization</th>
                      <th>Hospital</th>
                      <th>City</th>
                      <th>Phone</th>
                      <th>Email</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {hcps.map((doctor) => (
                      <tr key={doctor.id}>
                        <td>{doctor.id}</td>
                        <td>{doctor.doctor_name}</td>
                        <td>{doctor.specialization}</td>
                        <td>{doctor.hospital}</td>
                        <td>{doctor.city}</td>
                        <td>{doctor.phone}</td>
                        <td>{doctor.email}</td>

                        <td>
                          <button
                            onClick={() => deleteHCP(doctor.id)}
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
            </div>

            {/* RIGHT PANEL */}
            <div style={{ flex: 1 }}>
              <AIAssistantPanel
                title="🤖 HCP Assistant"
                placeholder="Ask AI to help manage doctors..."
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HCP;