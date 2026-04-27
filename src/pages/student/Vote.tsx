import { useEffect, useState } from "react";
import api from "../../api/axios";
import { Vote as VoteIcon, UserCheck, Award, CheckCircle, Loader2 } from "lucide-react";

export default function Vote() {
  const [candidates, setCandidates] = useState([]);
  const [votingId, setVotingId] = useState<number | null>(null);

  useEffect(() => {
    api.get("candidates/").then((res) => {
      setCandidates(res.data);
    });
  }, []);

  const handleVote = async (id: number) => {
    setVotingId(id);
    try {
      await api.post("vote/", {
        candidate_id: id,
        election_id: 1,
      });
      alert("Vote enregistré !");
    } finally {
      setVotingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-blue-50/30 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl shadow-lg mb-4">
            <VoteIcon className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Élection en cours
          </h1>
          <p className="text-gray-500 mt-2">Choisissez votre candidat</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {candidates.map((c: any) => (
            <div
              key={c.id}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-green-500/10 to-transparent rounded-bl-3xl" />
              
              <div className="p-6 text-center">
                <div className="mx-auto w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mb-4 shadow-inner">
                  <Award className="w-10 h-10 text-gray-600" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {c.name}
                </h3>
                
                <div className="h-px bg-gray-200 my-4" />
                
                <button
                  onClick={() => handleVote(c.id)}
                  disabled={votingId === c.id}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-medium py-3 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {votingId === c.id ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Traitement...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-4 w-4" />
                      <span>Voter</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {candidates.length === 0 && (
          <div className="text-center py-12">
            <UserCheck className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-400">Aucun candidat disponible</p>
          </div>
        )}
      </div>
    </div>
  );
}