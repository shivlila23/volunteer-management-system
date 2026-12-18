// Main component. Stage 1 only shows a test page that checks the backend connection.
import { Routes, Route } from "react-router-dom";
import SetupCheck from "./pages/SetupCheck.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<SetupCheck />} />
    </Routes>
  );
}

export default App;
