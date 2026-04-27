import { BrowserRouter, Routes, Route } from "react-router-dom";

// Auth
import Login from "./pages/auth/Login";

// Student
import StudentDashboard from "./pages/student/Dashboard";
import Vote from "./pages/student/Vote";
import Results from "./pages/student/Results";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth */}
        <Route path="/login" element={<Login />} />

        {/* Student */}
        <Route path="/" element={<StudentDashboard />} />
        <Route path="/vote" element={<Vote />} />
        <Route path="/results" element={<Results />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;