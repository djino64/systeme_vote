import { Link } from "react-router-dom";
import { User, Vote, BarChart3, LogOut } from "lucide-react";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-gray-900 text-white flex flex-col p-4">
      <h2 className="text-xl font-bold mb-6">🗳️ Vote System</h2>

      <nav className="flex flex-col gap-4">
        <Link to="/dashboard" className="flex items-center gap-2 hover:text-blue-400">
          <User size={18} /> Dashboard
        </Link>

        <Link to="/vote" className="flex items-center gap-2 hover:text-blue-400">
          <Vote size={18} /> Voter
        </Link>

        <Link to="/results" className="flex items-center gap-2 hover:text-blue-400">
          <BarChart3 size={18} /> Résultats
        </Link>
      </nav>

      <div className="mt-auto">
        <button className="flex items-center gap-2 text-red-400 hover:text-red-600">
          <LogOut size={18} /> Logout
        </button>
      </div>
    </div>
  );
}