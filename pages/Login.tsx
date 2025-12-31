
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import { AlertCircle, ArrowRight, Lock, Mail, Eye, EyeOff, ChevronLeft, ShieldCheck, Zap } from 'lucide-react';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleQuickLogin = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    login('', ''); // Connexion vide pour le mode démo
    setIsLoading(false);
    navigate('/');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    // Simulation d'un délai de traitement sécurisé
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // On appelle login même si c'est vide car App.tsx gère désormais le mode démo
    login(email, password);
    setIsLoading(false);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex bg-white overflow-hidden selection:bg-[#c29d59]/30 relative">
      
      {/* BOUTON RETOUR ÉPURÉ */}
      <Link 
        to="/" 
        className="absolute top-10 left-10 z-[110] flex items-center gap-3 text-white lg:text-stone-400 hover:text-[#c29d59] transition-all duration-500 group"
      >
        <div className="w-12 h-12 rounded-full border border-white/20 lg:border-stone-100 flex items-center justify-center group-hover:border-[#c29d59] bg-white/5 lg:bg-transparent backdrop-blur-md lg:backdrop-blur-none transition-all shadow-sm">
          <ChevronLeft className="w-5 h-5" />
        </div>
        <div className="overflow-hidden">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] hidden sm:block translate-y-0 group-hover:-translate-y-px transition-transform">
            Retour Maison
          </span>
        </div>
      </Link>

      {/* PANNEAU GAUCHE : VISUEL IMMERSIF */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 transform scale-100 animate-slow-zoom">
          <img 
            src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=95&w=2600" 
            className="w-full h-full object-cover" 
            alt="Maison Flamme Douce Atmosphere" 
          />
          <div className="absolute inset-0 bg-stone-950/45"></div>
        </div>
        
        <div className="relative z-10 m-auto text-center px-12 animate-fade-up">
          <div className="mb-10">
            <span className="text-[#c29d59] text-[11px] font-bold tracking-[0.6em] uppercase mb-5 block">Authentification</span>
            <div className="text-6xl font-serif font-bold text-white tracking-tighter mb-4">
              Flamme <span className="italic font-normal text-[#c29d59]">Douce</span>
            </div>
            <div className="w-14 h-px bg-white/20 mx-auto"></div>
          </div>
          <p className="text-stone-200 font-light italic text-xl max-w-sm mx-auto leading-relaxed">
            "Signer l'atmosphère par l'excellence olfactive."
          </p>
        </div>

        <div className="absolute bottom-12 inset-x-0 flex justify-center">
           <div className="flex items-center gap-3 px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl">
             <ShieldCheck className="w-3.5 h-3.5 text-[#c29d59]" />
             <span className="text-white/40 text-[9px] font-bold uppercase tracking-[0.3em]">Accès Crypté SSL</span>
           </div>
        </div>
      </div>

      {/* PANNEAU DROIT : FORMULAIRE ÉLÉGANT */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 lg:p-24 bg-[#fbfbf9]">
        <div className="max-w-md w-full animate-fade-up" style={{ animationDelay: '0.2s' }}>
          
          <div className="mb-12 text-center lg:text-left">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-stone-100 bg-white shadow-sm mb-8">
              <div className="w-1.5 h-1.5 rounded-full bg-[#c29d59] animate-pulse"></div>
              <span className="text-stone-400 text-[9px] font-bold tracking-[0.3em] uppercase">Espace Partenaire Officiel</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-6 leading-tight">Accéder à <br/> vos privilèges.</h1>
            <p className="text-stone-400 font-light text-base leading-relaxed">
              Connectez-vous pour accéder à vos tarifs exclusifs ou utilisez l'accès rapide démo.
            </p>
          </div>

          <div className="space-y-6">
            <button 
              onClick={handleQuickLogin}
              disabled={isLoading}
              className="w-full group bg-white border border-stone-200 text-stone-900 py-5 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] hover:border-[#c29d59] hover:text-[#c29d59] transition-all duration-500 flex items-center justify-center gap-3 shadow-sm"
            >
              <Zap className="w-3.5 h-3.5 text-[#c29d59]" />
              Accès Rapide (Mode Démo)
            </button>

            <div className="relative flex items-center py-4">
              <div className="flex-grow border-t border-stone-100"></div>
              <span className="flex-shrink mx-4 text-[9px] font-bold text-stone-300 uppercase tracking-widest">Ou via identifiants</span>
              <div className="flex-grow border-t border-stone-100"></div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="relative group">
                <label className="absolute -top-3.5 left-0 text-[10px] font-bold text-stone-400 uppercase tracking-widest transition-all group-focus-within:text-[#c29d59]">
                  Email Professionnel
                </label>
                <div className="relative flex items-center border-b border-stone-200 group-focus-within:border-[#c29d59] transition-all py-4">
                  <Mail className="w-4 h-4 text-stone-300 group-focus-within:text-[#c29d59] transition-colors" />
                  <input
                    type="email"
                    placeholder="demo@etablissement.be"
                    className="w-full pl-5 bg-transparent text-sm font-medium text-stone-900 placeholder:text-stone-200 outline-none"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="relative group">
                <div className="flex justify-between items-center absolute -top-3.5 w-full">
                  <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest transition-all group-focus-within:text-[#c29d59]">
                    Mot de Passe
                  </label>
                </div>
                <div className="relative flex items-center border-b border-stone-200 group-focus-within:border-[#c29d59] transition-all py-4">
                  <Lock className="w-4 h-4 text-stone-300 group-focus-within:text-[#c29d59] transition-colors" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••••••"
                    className="w-full pl-5 bg-transparent text-sm font-medium text-stone-900 placeholder:text-stone-200 outline-none"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="p-1 text-stone-300 hover:text-stone-600 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full relative group overflow-hidden bg-stone-900 text-white py-6 rounded-full text-[10px] font-bold uppercase tracking-[0.4em] transition-all duration-700 shadow-2xl shadow-stone-900/10 disabled:opacity-70 flex items-center justify-center gap-4"
              >
                {isLoading ? (
                  <div className="flex items-center gap-4">
                    <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                    <span className="tracking-widest">Traitement...</span>
                  </div>
                ) : (
                  <>
                    <span className="relative z-10">Authentification B2B</span>
                    <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1.5 transition-transform" />
                    <div className="absolute inset-0 bg-[#c29d59] translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]"></div>
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="mt-16 pt-10 border-t border-stone-100 flex flex-col items-center">
            <span className="text-stone-300 text-[10px] uppercase tracking-widest font-bold mb-6">Pas encore de compte ?</span>
            <Link to="/register" className="group flex flex-col items-center gap-2">
              <span className="text-stone-900 font-bold uppercase tracking-[0.3em] text-xs group-hover:text-[#c29d59] transition-colors">
                Demander un accès professionnel
              </span>
              <div className="w-8 h-px bg-stone-200 group-hover:w-20 group-hover:bg-[#c29d59] transition-all duration-700"></div>
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slow-zoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
        .animate-slow-zoom {
          animation: slow-zoom 25s ease-in-out infinite alternate;
        }
      `}</style>
    </div>
  );
};

export default Login;
