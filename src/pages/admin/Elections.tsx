import { useEffect, useState } from "react";
import api from "../../api/axios";
import { Calendar, Plus, List, CheckCircle, Clock, Sparkles, Vote, Trophy } from "lucide-react";

export default function Elections() {
  const [elections, setElections] = useState([]);
  const [title, setTitle] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  const fetchData = () => {
    api.get("elections/").then((res) => setElections(res.data));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const createElection = async () => {
    setIsCreating(true);
    await api.post("elections/", {
      title,
      is_active: true,
    });
    setTitle("");
    await fetchData();
    setIsCreating(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-emerald-50/30 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl shadow-lg mb-4">
            <Calendar className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Gestion des Élections
          </h1>
          <p className="text-gray-500 mt-2 flex items-center justify-center gap-2">
            <Vote className="w-4 h-4" />
            <span>{elections.length} {elections.length === 1 ? 'élection active' : 'élections actives'}</span>
          </p>
        </div>

        {/* Create Election Form */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="w-5 h-5 text-emerald-600" />
            <h2 className="text-lg font-semibold text-gray-800">Créer une élection</h2>
          </div>
          
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all bg-gray-50/50"
                placeholder="Titre de l'élection"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && title.trim() && createElection()}
              />
            </div>
            
            <button
              onClick={createElection}
              disabled={isCreating || !title.trim()}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-medium px-6 py-2.5 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isCreating ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  <span>Création...</span>
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" />
                  <span>Créer</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Elections List */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
          <div className="flex items-center gap-2 px-6 py-4 bg-gradient-to-r from-gray-50 to-white border-b border-gray-200">
            <List className="w-5 h-5 text-emerald-600" />
            <h2 className="text-lg font-semibold text-gray-800">Élections en cours</h2>
          </div>
          
          {elections.length > 0 ? (
            <div className="divide-y divide-gray-100">
              {elections.map((e: any, index: number) => {
                const isActive = e.is_active;
                
                return (
                  <div
                    key={e.id}
                    className="p-5 hover:bg-gray-50 transition-all duration-300 group"
                  >
                    <div className="flex items-start gap-4">
                      {/* Election number badge */}
                      <div className="flex-shrink-0">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${
                          isActive 
                            ? 'bg-gradient-to-r from-emerald-500 to-teal-500' 
                            : 'bg-gradient-to-r from-gray-400 to-gray-500'
                        }`}>
                          <span className="text-white font-bold text-sm">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                        </div>
                      </div>
                      
                      {/* Election content */}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <h3 className="font-bold text-gray-800 text-lg">
                            {e.title}
                          </h3>
                          
                          {/* Status badge */}
                          <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
                            isActive
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-gray-100 text-gray-600'
                          }`}>
                            {isActive ? (
                              <>
                                <CheckCircle className="w-3 h-3" />
                                <span>Active</span>
                              </>
                            ) : (
                              <>
                                <Clock className="w-3 h-3" />
                                <span>Terminée</span>
                              </>
                            )}
                          </span>
                        </div>
                        
                        {/* Election metadata */}
                        <div className="flex items-center gap-4 text-xs text-gray-400 mt-1">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            ID: {e.id}
                          </span>
                          {isActive && (
                            <span className="flex items-center gap-1">
                              <Vote className="w-3 h-3" />
                              Votes en cours
                            </span>
                          )}
                        </div>
                      </div>
                      
                      {/* Hover indicator */}
                      <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Sparkles className="w-4 h-4 text-emerald-400" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-400">Aucune élection pour le moment</p>
              <p className="text-gray-300 text-sm mt-2">Créez votre première élection</p>
            </div>
          )}
        </div>

        {/* Info Note */}
        {elections.length > 0 && (
          <div className="mt-6 text-center text-xs text-gray-400 flex items-center justify-center gap-2">
            <CheckCircle className="w-3 h-3 text-emerald-500" />
            <span>Les élections actives sont ouvertes aux votes</span>
          </div>
        )}
      </div>
    </div>
  );
}