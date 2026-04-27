import { useEffect, useState } from "react";
import api from "../../api/axios";
import { BarChart3, Trophy, Users, Vote, TrendingUp, Award } from "lucide-react";

export default function Results() {
  const [results, setResults] = useState([]);

  useEffect(() => {
    api.get("results/").then((res) => {
      setResults(res.data);
    });
  }, []);

  const totalVotes = results.reduce((sum: number, r: any) => sum + r.votes, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-purple-50/30 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl shadow-lg mb-4">
            <BarChart3 className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Résultats de l'élection
          </h1>
          <p className="text-gray-500 mt-2 flex items-center justify-center gap-2">
            <Users className="w-4 h-4" />
            <span>{totalVotes} votes au total</span>
          </p>
        </div>

        {/* Results list */}
        <div className="space-y-4">
          {results.map((r: any, index) => {
            const percentage = totalVotes > 0 ? (r.votes / totalVotes) * 100 : 0;
            const isWinner = index === 0 && results.length > 0;
            
            return (
              <div
                key={index}
                className={`group relative bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border ${
                  isWinner ? 'border-yellow-400 bg-gradient-to-r from-yellow-50/50 to-transparent' : 'border-gray-100'
                }`}
              >
                {/* Winner badge */}
                {isWinner && (
                  <div className="absolute top-0 right-0">
                    <div className="flex items-center gap-1 bg-gradient-to-r from-yellow-500 to-amber-500 text-white px-3 py-1 rounded-bl-2xl text-sm font-medium">
                      <Trophy className="w-3 h-3" />
                      <span>Leader</span>
                    </div>
                  </div>
                )}

                <div className="p-5">
                  {/* Candidate info */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        isWinner ? 'bg-gradient-to-r from-yellow-500 to-amber-500' : 'bg-gradient-to-r from-gray-500 to-gray-600'
                      }`}>
                        <Award className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-gray-800">
                          {r.candidate}
                        </h3>
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                          <Vote className="w-3 h-3" />
                          {r.votes} {r.votes === 1 ? 'vote' : 'votes'}
                        </p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <span className="text-2xl font-bold text-gray-800">
                        {percentage.toFixed(1)}%
                      </span>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="relative">
                    <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-1000 ease-out ${
                          isWinner
                            ? 'bg-gradient-to-r from-yellow-500 to-amber-500'
                            : 'bg-gradient-to-r from-purple-600 to-indigo-600'
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    
                    {/* Animated counter effect */}
                    <div 
                      className="absolute top-0 h-full flex items-center justify-end pr-2"
                      style={{ width: `${percentage}%` }}
                    >
                      {percentage > 8 && (
                        <TrendingUp className="w-3 h-3 text-white opacity-75" />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty state */}
        {results.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl shadow-md border border-gray-100">
            <BarChart3 className="w-20 h-20 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">Aucun résultat disponible</p>
            <p className="text-gray-300 text-sm mt-2">Les votes seront affichés ici</p>
          </div>
        )}

        {/* Footer note */}
        {results.length > 0 && (
          <div className="mt-8 text-center text-sm text-gray-400 flex items-center justify-center gap-2">
            <TrendingUp className="w-3 h-3" />
            <span>Mise à jour en temps réel</span>
          </div>
        )}
      </div>
    </div>
  );
}