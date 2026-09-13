import React from 'react';
import { Link } from 'react-router-dom';
import { Play, ArrowUpRight, Flame, Leaf, MapPin, Quote } from 'lucide-react';
import { Counter, MaskedLines, ParallaxImage, Reveal, Stagger, StaggerItem } from '../components/Motion';

const SECTORS = [
  { title: 'Hôtellerie Belge', img: '/images/oali.jpg', tag: 'Signature' },
  { title: 'Événements Pro', img: '/images/horiance.jpg', tag: 'Prestige' },
  { title: "Cadeaux d'Affaires", img: '/images/serenity.jpg', tag: 'Exclusive' },
];

const NUMBERS = [
  { value: 60, suffix: ' h', label: 'de combustion par pièce' },
  { value: 100, suffix: ' %', label: 'cire végétale' },
  { value: 4, suffix: '', label: 'villes livrées en 48 h' },
  { value: 12, suffix: '', label: 'ans de savoir-faire' },
];

const STEPS = [
  {
    icon: Leaf,
    title: 'La cire',
    text: "Soja et colza européens, sans paraffine ni additif de synthèse. Le support ne doit jamais couvrir la fragrance.",
  },
  {
    icon: Flame,
    title: 'Le tirage',
    text: "Coulée à 62 °C puis repos de dix jours en cave. C'est ce temps mort qui donne une flamme droite et une odeur stable.",
  },
  {
    icon: MapPin,
    title: "L'atelier",
    text: "Tout est monté avenue Louise, à la main, par lots de cent cinquante pièces au maximum.",
  },
];

const Home: React.FC = () => {
  return (
    <div className="bg-[#fbfbf9] overflow-hidden">
      {/* Cinematic Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          {/* Slow push-in: the previous class, `animate-entrance`, was never
              defined anywhere, so the hero sat perfectly still. */}
          <img
            src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=95&w=2600"
            className="w-full h-full object-cover animate-hero-zoom"
            alt="Une bougie Flamme Douce allumée dans une ambiance tamisée"
          />
          <div className="absolute inset-0 bg-stone-950/45"></div>
        </div>

        <div className="relative z-10 w-full max-w-[1900px] mx-auto px-6 md:px-12 lg:px-24 text-white">
          <div className="max-w-4xl space-y-8 md:space-y-12 lg:space-y-16">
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
          <Reveal>
            <p className="text-stone-400 text-[8px] md:text-[9px] font-bold uppercase tracking-[0.4em] md:tracking-[0.5em] mb-12 md:mb-16">Partenaire des établissements d'exception</p>
          </Reveal>
          <Stagger className="flex flex-wrap justify-center items-center gap-x-8 md:gap-x-20 gap-y-8 md:gap-y-12">
            {['AMIGO', 'METROPOLE', 'THE PAND', 'HERITAGE'].map((name) => (
              <StaggerItem key={name}>
                <span className="text-xl md:text-3xl font-serif font-bold text-stone-900 tracking-widest opacity-40 hover:opacity-100 transition-opacity duration-700">
                  {name}
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Grid Section */}
      <section className="py-24 md:py-40 bg-[#fbfbf9]">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-32 items-end mb-20 md:mb-28">
            <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-stone-900 leading-[1] md:leading-[0.95]">
              <MaskedLines
                lines={[
                  "L'excellence",
                  'au service du',
                  <span key="pro" className="text-[#c29d59] italic font-normal">professionnel.</span>,
                ]}
              />
            </h2>
            <Reveal delay={0.2} className="pb-4 md:pb-6">
              {/* This paragraph carried both text-stone-50 and text-stone-500;
                  which one won depended on stylesheet order, not intent. */}
              <p className="text-stone-500 text-base md:text-xl font-light leading-relaxed mb-8 md:mb-10 max-w-lg">
                Notre département B2B accompagne les hôtels et entreprises dans la création d'expériences mémorables.
              </p>
              <Link to="/contact" className="text-stone-950 font-bold text-[10px] md:text-xs uppercase tracking-[0.2em] flex items-center group">
                Demander une étude personnalisée
                <span className="ml-4 w-12 h-px bg-stone-950 group-hover:w-20 group-hover:bg-[#c29d59] transition-all duration-700"></span>
              </Link>
            </Reveal>
          </div>

          <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {SECTORS.map((sector) => (
              <StaggerItem key={sector.title}>
                <Link to="/products" className="group relative aspect-[4/5] overflow-hidden rounded-sm hover-reveal block">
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
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Atelier — the making, which the homepage never showed */}
      <section className="bg-white border-y border-stone-100">
        <div className="max-w-[1400px] mx-auto px-6 py-24 md:py-40">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28 items-center">
            <Reveal>
              <ParallaxImage
                src="/images/atelier-craft.png"
                alt="Coulée de la cire à la main dans l'atelier bruxellois"
                className="aspect-[4/5] rounded-sm"
                amount={6}
              />
            </Reveal>

            <div>
              <Reveal>
                <span className="text-[#c29d59] text-[9px] md:text-[10px] font-bold tracking-[0.4em] uppercase mb-8 flex items-center gap-4">
                  <span className="w-8 h-px bg-[#c29d59]" />
                  L'atelier
                </span>
              </Reveal>

              <h2 className="text-4xl md:text-6xl font-serif font-bold text-stone-900 leading-[1] mb-10">
                <MaskedLines
                  lines={[
                    'Trois gestes,',
                    <span key="rien" className="italic font-normal text-stone-400">rien de plus.</span>,
                  ]}
                />
              </h2>

              <Stagger className="space-y-10">
                {STEPS.map((step) => (
                  <StaggerItem key={step.title}>
                    <div className="flex gap-6">
                      <div className="w-12 h-12 shrink-0 rounded-full border border-stone-200 flex items-center justify-center text-[#c29d59]">
                        <step.icon className="w-4 h-4" strokeWidth={1.5} />
                      </div>
                      <div>
                        <h3 className="text-lg font-serif font-bold text-stone-900 mb-2">{step.title}</h3>
                        <p className="text-stone-500 font-light leading-relaxed max-w-md">{step.text}</p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>

              <Reveal delay={0.2}>
                <Link to="/about" className="mt-12 inline-flex items-center text-stone-950 font-bold text-[10px] md:text-xs uppercase tracking-[0.2em] group">
                  Visiter l'atelier
                  <span className="ml-4 w-12 h-px bg-stone-950 group-hover:w-20 group-hover:bg-[#c29d59] transition-all duration-700" />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="bg-[#fbfbf9] py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-6">
          <Stagger className="grid grid-cols-2 lg:grid-cols-4 gap-y-14 gap-x-8">
            {NUMBERS.map((item) => (
              <StaggerItem key={item.label}>
                <div className="border-l border-stone-200 pl-6 md:pl-8">
                  <p className="text-4xl md:text-6xl font-serif font-bold text-stone-900 mb-3 whitespace-nowrap">
                    <Counter to={item.value} suffix={item.suffix} />
                  </p>
                  <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.25em] text-stone-400 leading-relaxed">
                    {item.label}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Testimonial + closing CTA */}
      <section className="bg-stone-950 text-white">
        <div className="max-w-[1400px] mx-auto px-6 py-24 md:py-40">
          <Reveal className="max-w-4xl mx-auto text-center">
            <Quote className="w-10 h-10 text-[#c29d59] mx-auto mb-12" strokeWidth={1} />
            <blockquote className="text-2xl md:text-4xl lg:text-5xl font-serif font-normal italic leading-[1.3] mb-12">
              « Nos clients demandent le nom de la bougie avant même de demander celui du vin. »
            </blockquote>
            <footer className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.4em] text-white/40">
              Directrice d'exploitation · Hôtel des Galeries, Bruxelles
            </footer>
          </Reveal>

          <Reveal delay={0.2} className="mt-24 md:mt-32 pt-16 border-t border-white/10 flex flex-col lg:flex-row items-center justify-between gap-10 text-center lg:text-left">
            <div>
              <h2 className="text-3xl md:text-5xl font-serif font-bold leading-tight mb-4">
                Parlons de <span className="italic font-normal text-[#c29d59]">votre maison.</span>
              </h2>
              <p className="text-white/50 font-light max-w-lg">
                Échantillons, personnalisation d'étiquette, volumes : une étude sur mesure sous 48 h.
              </p>
            </div>
            <Link
              to="/contact"
              className="shrink-0 px-12 py-6 bg-white text-stone-950 rounded-full font-bold text-[10px] md:text-[11px] uppercase tracking-[0.2em] hover:bg-[#c29d59] hover:text-white transition-all duration-700"
            >
              Demander une étude
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Home;
