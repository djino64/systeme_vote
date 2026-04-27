import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";
import Vote from "../pages/student/Vote";
import Results from "../pages/student/Results";

import Dashboard from "../pages/admin/Dashboard";
import Candidates from "../pages/admin/Candidates";
import Elections from "../pages/admin/Elections";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/vote" element={<Vote />} />
        <Route path="/results" element={<Results />} />

        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/candidates" element={<Candidates />} />
        <Route path="/admin/elections" element={<Elections />} />
      </Routes>
    </BrowserRouter>
  );
}