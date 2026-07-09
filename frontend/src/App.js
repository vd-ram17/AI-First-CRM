import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import HCP from "./pages/HCP";
import LogInteraction from "./pages/LogInteraction";
import AIChat from "./pages/AIChat";
import Reports from "./pages/Reports";
import Interactions from "./pages/Interactions";
import EditInteraction from "./pages/EditInteraction";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/hcp" element={<HCP />} />
      <Route path="/interaction" element={<LogInteraction />} />
      <Route path="/chat" element={<AIChat />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/interactions" element={<Interactions />} />
      <Route path="/interaction/edit/:id" element={<EditInteraction />} />
    </Routes>
  );
}

export default App;