import { useEffect, useState } from "react";
import api from "../../api/axios";
import { Users, UserPlus, UserCheck, Plus, List, User, Sparkles } from "lucide-react";

export default function Candidates() {
  const [candidates, setCandidates] = useState([]);
  const [name, setName] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  const fetchData = () => {
    api.get("candidates/").then((res) => setCandidates(res.data));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addCandidate = async () => {
    setIsAdding(true);
    await api.post("candidates/", { name, election: 1 });
    setName("");
    await fetchData();
    setIsAdding(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-blue-50/30 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-lg mb-4">
            <Users className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Gestion des Candidats
          </h1>
          <p className="text-gray-500 mt-2 flex items-center justify-center gap-2">
            <UserCheck className="w-4 h-4" />
            <span>{candidates.length} {candidates.length === 1 ? 'candidat inscrit' : 'candidats inscrits'}</span>
          </p>
        </div>

        {/* Add Candidate Form */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <UserPlus className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-800">Ajouter un candidat</h2>
          </div>
          
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all bg-gray-50/50"
                placeholder="Nom du candidat"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && name.trim() && addCandidate()}
              />
            </div>
            
            <button
              onClick={addCandidate}
              disabled={isAdding || !name.trim()}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium px-6 py-2.5 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isAdding ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  <span>Ajout...</span>
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" />
                  <span>Ajouter</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Candidates List */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
          <div className="flex items-center gap-2 px-6 py-4 bg-gradient-to-r from-gray-50 to-white border-b border-gray-200">
            <List className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-800">Liste des candidats</h2>
          </div>
          
          {candidates.length > 0 ? (
            <div className="divide-y divide-gray-100">
              {candidates.map((c: any, index: number) => (
                <div
                  key={c.id}
                  className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors group"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <span className="text-blue-600 font-bold text-sm">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  
                  <div className="flex-1 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center shadow-sm">
                      <User className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-800 font-medium">{c.name}</span>
                  </div>
                  
                  <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Sparkles className="w-4 h-4 text-blue-400" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <UserPlus className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-400">Aucun candidat pour le moment</p>
              <p className="text-gray-300 text-sm mt-2">Ajoutez votre premier candidat</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}