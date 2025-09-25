// src/App.jsx

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard/dashboard";
import PrivateRoute from "./components/PrivateRoute";
import DishaGenRoadmap from "./pages/Roadmap/DishaGenRoadmap";
import StageSelection from "./components/Career_Advisor/StageSelection";
import './pages/Career_Advisor/career.css'


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        {/* CORRECTED LINE: Added the self-closing tag '/>' */}
        <Route path="/roadmap" element={<DishaGenRoadmap />} />
        <Route path="/StageSelection" element={<StageSelection />} />
        
        {/* Protected Dashboard Route */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;