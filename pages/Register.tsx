
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import { Briefcase, User as UserIcon, Lock, ArrowRight, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';
import { Company } from '../types';

const Register: React.FC = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    companyName: '',
    managerName: '',
    address: '',
    email: '',
    phone: '',
    vatNumber: '',
    password: '',
    confirmPassword: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Les mots de passe ne correspondent pas.");
      return;
    }
    const company: Company = {
      id: 'c' + Date.now(),
      name: formData.companyName,
      managerName: formData.managerName,
      address: formData.address,
      email: formData.email,
      phone: formData.phone,
      vatNumber: formData.vatNumber
    };
    register(company, formData.email, formData.password);
    navigate('/dashboard');
  };

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-[#fbfbf9] min-h-screen pt-44 pb-32">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Header Register */}
        <div className="text-center mb-24 animate-fade-up">
          <span className="text-[#c29d59] text-[10px] font-bold tracking-[0.5em] uppercase mb-6 block">Programme Partenaire</span>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-stone-900 mb-6">Devenir Partenaire</h1>
          <p className="text-stone-500 font-light text-xl max-w-2xl mx-auto leading-relaxed">
            Rejoignez notre cercle exclusif de professionnels et accédez à l'excellence olfactive pour votre établissement.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-16 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
            
            {/* Colonne 1: L'Entreprise */}
            <div className="space-y-12">
              <div className="flex items-center gap-4 border-b border-stone-100 pb-6">
                <div className="w-10 h-10 rounded-full bg-stone-50 flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-[#c29d59]" />
                </div>
                <h3 className="text-[11px] font-bold text-stone-900 uppercase tracking-[0.3em]">Informations Société</h3>
              </div>
              
              <div className="space-y-10">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Raison Sociale</label>
                  <input required type="text" value={formData.companyName} onChange={(e) => updateField('companyName', e.target.value)} placeholder="Ex: Boutique Grand Place" className="w-full px-0 py-3 border-b border-stone-100 bg-transparent text-lg font-serif font-bold text-stone-900 focus:border-[#c29d59] outline-none transition-all placeholder:text-stone-200" />
                </div>
                
                <div className="space-y-2 relative">
                  <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Numéro TVA (Belgique)</label>
                  <input required type="text" value={formData.vatNumber} onChange={(e) => updateField('vatNumber', e.target.value)} placeholder="BE 0XXX.XXX.XXX" className="w-full px-0 py-3 border-b border-stone-100 bg-transparent text-lg font-serif font-bold text-stone-900 focus:border-[#c29d59] outline-none transition-all placeholder:text-stone-200" />
                  <p className="text-[9px] text-stone-300 font-medium uppercase mt-2">Vérification VIES automatique</p>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Siège Social</label>
                  <div className="relative">
                    <MapPin className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-300" />
                    <input required type="text" value={formData.address} onChange={(e) => updateField('address', e.target.value)} placeholder="Rue, Code Postal, Ville" className="w-full pl-8 pr-4 py-3 border-b border-stone-100 bg-transparent text-sm font-medium text-stone-900 focus:border-[#c29d59] outline-none transition-all placeholder:text-stone-200" />
                  </div>
                </div>
              </div>
            </div>

            {/* Colonne 2: Le Responsable & Sécurité */}
            <div className="space-y-12">
              <div className="flex items-center gap-4 border-b border-stone-100 pb-6">
                <div className="w-10 h-10 rounded-full bg-stone-50 flex items-center justify-center">
                  <UserIcon className="w-5 h-5 text-[#c29d59]" />
                </div>
                <h3 className="text-[11px] font-bold text-stone-900 uppercase tracking-[0.3em]">Contact & Accès</h3>
              </div>

              <div className="space-y-10">
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Gestionnaire</label>
                    <input required type="text" value={formData.managerName} onChange={(e) => updateField('managerName', e.target.value)} placeholder="Nom Complet" className="w-full px-0 py-3 border-b border-stone-100 bg-transparent text-sm font-bold text-stone-900 focus:border-[#c29d59] outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Téléphone</label>
                    <input required type="tel" value={formData.phone} onChange={(e) => updateField('phone', e.target.value)} placeholder="+32" className="w-full px-0 py-3 border-b border-stone-100 bg-transparent text-sm font-bold text-stone-900 focus:border-[#c29d59] outline-none transition-all" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Email Professionnel</label>
                  <div className="relative">
                    <Mail className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-300" />
                    <input required type="email" value={formData.email} onChange={(e) => updateField('email', e.target.value)} placeholder="votre-email@pro.be" className="w-full pl-8 pr-4 py-3 border-b border-stone-100 bg-transparent text-sm font-medium text-stone-900 focus:border-[#c29d59] outline-none transition-all" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8 pt-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Mot de passe</label>
                    <input required type="password" value={formData.password} onChange={(e) => updateField('password', e.target.value)} className="w-full px-0 py-3 border-b border-stone-100 bg-transparent text-sm font-bold text-stone-900 focus:border-[#c29d59] outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Confirmation</label>
                    <input required type="password" value={formData.confirmPassword} onChange={(e) => updateField('confirmPassword', e.target.value)} className="w-full px-0 py-3 border-b border-stone-100 bg-transparent text-sm font-bold text-stone-900 focus:border-[#c29d59] outline-none transition-all" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Formulaire */}
          <div className="pt-12 flex flex-col items-center border-t border-stone-100">
            <div className="flex items-center gap-3 mb-12 text-stone-400">
               <ShieldCheck className="w-5 h-5 text-[#c29d59]" />
               <p className="text-[10px] font-medium uppercase tracking-[0.2em]">Données chiffrées & certifiées</p>
            </div>
            
            <button type="submit" className="px-20 py-6 bg-stone-900 text-white rounded-full text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-[#c29d59] transition-all duration-700 shadow-2xl shadow-stone-900/10 flex items-center gap-4">
              Valider ma demande de partenariat <ArrowRight className="w-4 h-4" />
            </button>
            
            <p className="mt-10 text-center text-stone-400 text-[10px] max-w-lg leading-relaxed font-medium uppercase tracking-wider">
              En soumettant ce formulaire, vous acceptez d'être recontacté par notre service B2B pour valider votre éligibilité au programme partenaire Flamme Douce.
            </p>
          </div>
        </form>

        <div className="mt-20 text-center">
           <p className="text-stone-500 font-light text-sm mb-4">Déjà membre de notre réseau ?</p>
           <Link to="/login" className="text-[#c29d59] font-bold uppercase tracking-widest text-[10px] border-b border-[#c29d59] pb-1 hover:text-stone-900 hover:border-stone-900 transition-all">Accéder à mon espace</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
