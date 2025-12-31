
import React from 'react';
import { Link } from 'react-router-dom';
import { Play, ArrowUpRight } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="bg-[#fbfbf9] overflow-hidden">
      {/* Cinematic Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 scale-100 animate-entrance">
          <img
            src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=95&w=2600"
            className="w-full h-full object-cover"
            alt="Maison Flamme Douce"
          />
          <div className="absolute inset-0 bg-stone-950/45"></div>
        </div>

        <div className="relative z-10 w-full max-w-[1900px] mx-auto px-6 md:px-12 lg:px-24 text-white">
          <div className="max-w-4xl space-y-8 md:space-y-12 lg:space-y-16">
            <div className="overflow-hidden"></div>
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[130px] font-serif font-bold leading-[0.9] md:leading-[0.85] tracking-tighter opacity-0 animate-fade-up" style={{ animationDelay: '0.6s' }}>
              Signer <br className="hidden sm:block" /> <span className="italic font-normal text-[#c29d59]">l'Atmosphère.</span>
            </h1>
            <p className="text-base md:text-xl lg:text-2xl text-stone-200 font-light max-w-xl opacity-0 animate-fade-up leading-relaxed" style={{ animationDelay: '0.8s' }}>
              Des créations olfactives d'exception conçues à Bruxelles pour sublimer l'expérience de vos clients.
            </p>
            <div className="flex flex-col sm:flex-row items-center space-y-6 sm:space-y-0 sm:space-x-8 md:space-x-12 opacity-0 animate-fade-up" style={{ animationDelay: '1s' }}>
              <Link
                to="/products"
                className="group w-full sm:w-auto text-center px-10 md:px-14 py-5 md:py-6 bg-white text-stone-950 rounded-full font-bold text-[10px] md:text-[11px] uppercase tracking-[0.2em] hover:bg-[#c29d59] hover:text-white transition-all duration-700 shadow-2xl"
              >
                La Collection B2B
              </Link>
              <Link to="/about" className="flex items-center space-x-4 md:space-x-6 group">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#c29d59] group-hover:bg-[#c29d59]/10 transition-all duration-700">
                  <Play className="w-3 h-3 fill-white" />
                </div>
                <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.3em] group-hover:text-[#c29d59] transition-colors">Découvrir l'Atelier</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 right-6 md:bottom-12 md:right-12 hidden sm:flex items-center space-x-6 md:space-x-8 text-white/40 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.4em]">
          <span className="hidden md:block">Bruxelles • Namur • Anvers</span>
          <div className="w-8 md:w-12 h-px bg-white/20"></div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 md:py-24 bg-white border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-stone-400 text-[8px] md:text-[9px] font-bold uppercase tracking-[0.4em] md:tracking-[0.5em] mb-12 md:mb-16">Partenaire des établissements d'exception</p>
          <div className="flex flex-wrap justify-center items-center gap-x-8 md:gap-x-20 gap-y-8 md:gap-y-12 opacity-30 grayscale transition-all duration-1000 hover:opacity-100 hover:grayscale-0">
            <span className="text-xl md:text-3xl font-serif font-bold text-stone-900 tracking-widest">AMIGO</span>
            <span className="text-xl md:text-3xl font-serif font-bold text-stone-900 tracking-widest">METROPOLE</span>
            <span className="text-xl md:text-3xl font-serif font-bold text-stone-900 tracking-widest">THE PAND</span>
            <span className="text-xl md:text-3xl font-serif font-bold text-stone-900 tracking-widest">HERITAGE</span>
          </div>
        </div>
      </section>

      {/* Grid Section */}
      <section className="py-24 md:py-48 bg-[#fbfbf9]">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-end mb-24 md:mb-40">
            <div className="animate-fade-up">
              <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-stone-900 leading-[1] md:leading-[0.95] mb-8 md:mb-12">
                L'excellence <br /> au service du <br /> <span className="text-[#c29d59] italic font-normal">professionnel.</span>
              </h2>
            </div>
            <div className="pb-4 md:pb-6 animate-fade-up" style={{ animationDelay: '0.2s' }}>
              <p className="text-stone-50 text-base md:text-xl font-light leading-relaxed mb-8 md:mb-10 max-w-lg text-stone-500">
                Notre département B2B accompagne les hôtels et entreprises dans la création d'expériences mémorables.
              </p>
              <Link to="/contact" className="text-stone-950 font-bold text-[10px] md:text-xs uppercase tracking-[0.2em] flex items-center group">
                Demander une étude personnalisée
                <span className="ml-4 w-12 h-px bg-stone-950 group-hover:w-20 group-hover:bg-[#c29d59] transition-all duration-700"></span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {[
              { title: "Hôtellerie Belge", img: "/images/oali.jpg", tag: "Signature" },
              { title: "Événements Pro", img: "/images/horiance.jpg", tag: "Prestige" },
              { title: "Cadeaux d'Affaires", img: "/images/serenity.jpg", tag: "Exclusive" },
            ].map((sector, i) => (
              <Link to="/products" key={i} className="group relative aspect-[4/5] overflow-hidden rounded-sm hover-reveal block">
                <img src={sector.img} className="w-full h-full object-cover transition-all duration-[2s] group-hover:scale-110" alt={sector.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent opacity-40 group-hover:opacity-90 transition-opacity duration-700"></div>
                <div className="absolute top-6 right-6 md:top-8 md:right-8">
                  <span className="text-[8px] md:text-[9px] font-bold uppercase tracking-[0.3em] text-white px-3 md:px-4 py-1 border border-white/20 rounded-full backdrop-blur-md">{sector.tag}</span>
                </div>
                <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10">
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-white mb-2 md:mb-4">{sector.title}</h3>
                  <div className="flex items-center text-[9px] md:text-[10px] font-bold text-[#c29d59] uppercase tracking-widest translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
                    Découvrir la collection <ArrowUpRight className="ml-2 w-3 h-3" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
