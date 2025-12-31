
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="bg-[#fbfbf9] min-h-screen pt-44 pb-32">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Header Prestige */}
        <div className="text-center mb-24 animate-fade-up">
          <span className="text-[#c29d59] text-[10px] font-bold tracking-[0.5em] uppercase mb-6 block">Service Contact B2B</span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-stone-900 mb-8">Nous Contacter</h1>
          <p className="text-stone-500 font-light text-xl max-w-2xl mx-auto leading-relaxed">
            Un projet pour votre établissement ? Nos experts à Bruxelles vous accompagnent dans votre signature olfactive.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Informations de contact */}
          <div className="lg:col-span-4 space-y-12 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <div className="space-y-10">
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-full border border-stone-200 flex items-center justify-center shrink-0 group-hover:border-[#c29d59] group-hover:bg-[#c29d59]/5 transition-all duration-500">
                  <Phone className="w-5 h-5 text-stone-400 group-hover:text-[#c29d59]" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-2">Ligne Directe Pro</h4>
                  <p className="text-lg font-serif font-bold text-stone-900">+32 2 123 45 67</p>
                  <p className="text-xs text-stone-400 font-light mt-1">Lu - Ve : 09:00 - 18:00</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-full border border-stone-200 flex items-center justify-center shrink-0 group-hover:border-[#c29d59] group-hover:bg-[#c29d59]/5 transition-all duration-500">
                  <Mail className="w-5 h-5 text-stone-400 group-hover:text-[#c29d59]" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-2">Support Partenaire</h4>
                  <p className="text-lg font-serif font-bold text-stone-900">pro@flammedouce.be</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-full border border-stone-200 flex items-center justify-center shrink-0 group-hover:border-[#c29d59] group-hover:bg-[#c29d59]/5 transition-all duration-500">
                  <MapPin className="w-5 h-5 text-stone-400 group-hover:text-[#c29d59]" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-2">Atelier & Showroom</h4>
                  <p className="text-lg font-serif font-bold text-stone-900 leading-tight">
                    Avenue Louise 145,<br />
                    1000 Bruxelles, Belgique
                  </p>
                </div>
              </div>
            </div>

            <div className="p-10 bg-stone-900 rounded-3xl text-white overflow-hidden relative group">
              <div className="relative z-10">
                <h4 className="text-xl font-serif font-bold mb-4">Échantillons Gratuits</h4>
                <p className="text-sm text-stone-400 font-light leading-relaxed mb-6">
                  Demandez notre kit de fragrances exclusif pour découvrir l'excellence Flamme Douce.
                </p>
                <button className="text-[10px] font-bold uppercase tracking-widest text-[#c29d59] border-b border-[#c29d59] pb-1 hover:text-white hover:border-white transition-all">
                  Commander le kit pro
                </button>
              </div>
              <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:scale-110 transition-transform duration-[2s]">
                <Send className="w-40 h-40" />
              </div>
            </div>
          </div>

          {/* Formulaire */}
          <div className="lg:col-span-8 animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <div className="bg-white p-8 md:p-14 lg:p-16 rounded-[2.5rem] shadow-sm border border-stone-100">
              {submitted ? (
                <div className="text-center py-20 flex flex-col items-center">
                  <CheckCircle2 className="w-16 h-16 text-[#c29d59] mb-8 animate-bounce" />
                  <h3 className="text-3xl font-serif font-bold text-stone-900 mb-4">Merci pour votre intérêt</h3>
                  <p className="text-stone-500 font-light max-w-md mx-auto leading-relaxed">
                    Votre demande a bien été transmise. Un conseiller B2B examinera votre projet et vous répondra sous 24h.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="mt-10 text-[10px] font-bold uppercase tracking-widest text-stone-400 hover:text-stone-900 transition-colors"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-12">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Entreprise</label>
                      <input 
                        required 
                        type="text" 
                        placeholder="Ex: Maison Louise"
                        className="w-full px-0 py-3 border-b border-stone-100 bg-transparent text-lg font-serif font-bold text-stone-900 focus:border-[#c29d59] outline-none transition-all" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">TVA (Belgique)</label>
                      <input 
                        required 
                        type="text" 
                        placeholder="BE 0XXX.XXX.XXX"
                        className="w-full px-0 py-3 border-b border-stone-100 bg-transparent text-lg font-serif font-bold text-stone-900 focus:border-[#c29d59] outline-none transition-all" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Email de contact</label>
                      <input 
                        required 
                        type="email" 
                        placeholder="contact@entreprise.be"
                        className="w-full px-0 py-3 border-b border-stone-100 bg-transparent text-lg font-serif font-bold text-stone-900 focus:border-[#c29d59] outline-none transition-all" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Sujet</label>
                      <select className="w-full px-0 py-3 border-b border-stone-100 bg-transparent text-sm font-medium text-stone-900 focus:border-[#c29d59] outline-none transition-all appearance-none">
                        <option>Demande de devis</option>
                        <option>Personnalisation</option>
                        <option>Devenir revendeur</option>
                        <option>Autre</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Détails du projet</label>
                    <textarea 
                      required 
                      rows={4} 
                      placeholder="Nombre de pièces, fragrance souhaitée, dates clés..."
                      className="w-full px-0 py-3 border-b border-stone-100 bg-transparent text-sm font-light text-stone-900 focus:border-[#c29d59] outline-none transition-all resize-none"
                    ></textarea>
                  </div>

                  <div className="pt-6">
                    <button type="submit" className="group relative w-full sm:w-auto px-12 py-5 bg-stone-900 text-white rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-[#c29d59] transition-all duration-500 shadow-xl shadow-stone-900/10 flex items-center justify-center gap-4">
                      Transmettre ma demande
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
