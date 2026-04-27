import { Link } from "react-router-dom";
import { LayoutDashboard, Users, Vote, Calendar, ChevronRight, Sparkles, Settings } from "lucide-react";

export default function Dashboard() {
  const menuItems = [
    {
      to: "/admin/candidates",
      title: "Gérer les candidats",
      description: "Ajouter, modifier ou supprimer des candidats",
      icon: Users,
      color: "from-blue-500 to-indigo-500",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600"
    },
    {
      to: "/admin/elections",
      title: "Gérer les élections",
      description: "Configurer les élections et les sessions de vote",
      icon: Vote,
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-indigo-50/30">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-6xl mx-auto px-8 py-12">
          <div className="flex items-center gap-3 mb-3">
            <LayoutDashboard className="w-8 h-8" />
            <span className="text-sm font-mono bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
              Interface Administrateur
            </span>
          </div>
          <h1 className="text-4xl font-bold mb-2">
            Tableau de bord
          </h1>
          <p className="text-indigo-100 text-lg max-w-2xl">
            Gérez l'ensemble des opérations électorales depuis un seul endroit
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-slate-50 to-transparent" />
      </div>

      {/* Menu Cards */}
      <div className="max-w-6xl mx-auto px-8 -mt-10 pb-12">
        <div className="grid md:grid-cols-2 gap-6">
          {menuItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              {/* Gradient background on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-gray-50 to-white" />
              
              {/* Decorative circle */}
              <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full ${item.bgColor} opacity-0 group-hover:opacity-30 transition-opacity duration-300`} />
              
              <div className="relative p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${item.color} flex items-center justify-center shadow-lg transform transition-transform group-hover:scale-110 duration-300`}>
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-gray-500 transition-colors duration-300" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-gray-900 transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-gray-500 text-sm leading-relaxed">
                  {item.description}
                </p>
                
                {/* Bottom indicator */}
                <div className="mt-4 flex items-center gap-2 text-xs text-gray-400 group-hover:text-gray-500 transition-colors">
                  <span>Accéder</span>
                  <Sparkles className="w-3 h-3" />
                </div>
              </div>
              
              {/* Border animation on hover */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </Link>
          ))}
        </div>

        {/* Quick Stats Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-4 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                <Users className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Gestion</p>
                <p className="text-sm font-medium text-gray-700">Candidats & Élections</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-4 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Configuration</p>
                <p className="text-sm font-medium text-gray-700">Sessions de vote</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-4 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
                <Settings className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Contrôle</p>
                <p className="text-sm font-medium text-gray-700">Paramètres avancés</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-8 text-center">
          <p className="text-xs text-gray-400 flex items-center justify-center gap-1">
            <Sparkles className="w-3 h-3" />
            Interface d'administration sécurisée
          </p>
        </div>
      </div>
    </div>
  );
}