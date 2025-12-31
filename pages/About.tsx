
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="bg-[#fbfbf9] min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Story Intro */}
        <div className="max-w-3xl mb-32 animate-fade-up">
          <span className="text-[#c29d59] text-xs font-bold tracking-[0.3em] uppercase mb-6 block">L'Esprit Flamme Douce</span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-stone-950 mb-10 leading-tight">
            Réenchanter <br /> vos espaces par <br /> <span className="italic font-normal">l'artisanat noble.</span>
          </h1>
          <p className="text-xl text-stone-500 font-light leading-relaxed">
            Depuis notre atelier à Bruxelles, nous accompagnons les établissements les plus prestigieux dans la création d'ambiances uniques. Notre mission : transformer chaque mèche qui brûle en une signature mémorable.
          </p>
        </div>

        {/* Art of Fragrance Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-48 animate-fade-up">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl font-serif font-bold text-stone-900 mb-8">Le Savoir-Faire Belge</h2>
            <p className="text-stone-500 font-light leading-relaxed mb-6">
              Nous ne choisissons pas seulement des parfums, nous composons des récits olfactifs. En partenariat avec les meilleures maisons de Grasse, nous sourçons des essences rares et précieuses pour les assembler à Bruxelles.
            </p>
            <p className="text-stone-500 font-light leading-relaxed">
              Chaque bougie est coulée à la main dans notre atelier, respectant un équilibre parfait entre la cire végétale, la mèche de coton et la concentration de parfum.
            </p>
            <div className="mt-12 grid grid-cols-2 gap-8 border-t border-stone-100 pt-12">
              <div>
                <span className="text-2xl font-serif font-bold text-[#c29d59] block">100%</span>
                <span className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">Cire Végétale</span>
              </div>
              <div>
                <span className="text-2xl font-serif font-bold text-[#c29d59] block">Bruxelles</span>
                <span className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">Atelier Local</span>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 aspect-video rounded-sm overflow-hidden shadow-2xl">
            <img src="/images/atelier-craft.png" className="w-full h-full object-cover" alt="Fabrication artisanale dans l'atelier" />
          </div>
        </div>

        {/* Atelier Visual Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-48 animate-fade-up">
          <div className="aspect-[4/5] overflow-hidden rounded-sm group">
            <img src="/images/horiance.jpg" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Processus de création" />
          </div>
          <div className="aspect-[4/5] overflow-hidden rounded-sm group md:translate-y-12">
            <img src="/images/van-remoortel.jpg" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Matières nobles" />
          </div>
          <div className="aspect-[4/5] overflow-hidden rounded-sm group">
            <img src="/images/rasteli.jpg" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Design et Texture" />
          </div>
        </div>

        {/* Commitment Cards */}
        <div className="bg-stone-950 rounded-[3rem] p-12 lg:p-24 text-white animate-fade-up">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Nos Engagements B2B</h2>
            <p className="text-stone-400 font-light max-w-xl mx-auto">Une structure pensée par des professionnels pour des professionnels.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="space-y-4">
              <h3 className="text-[#c29d59] font-serif font-bold text-2xl">Excellence Logistique</h3>
              <p className="text-stone-400 font-light leading-relaxed text-sm">Livraison express dans tout le Benelux, gestion des stocks multi-sites et emballages de protection renforcés.</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-[#c29d59] font-serif font-bold text-2xl">Accompagnement Dédié</h3>
              <p className="text-stone-400 font-light leading-relaxed text-sm">Un chef de projet dédié à Bruxelles pour chaque compte partenaire, assurant un suivi personnalisé de vos commandes.</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-[#c29d59] font-serif font-bold text-2xl">Innovation Durable</h3>
              <p className="text-stone-400 font-light leading-relaxed text-sm">Contenants réutilisables et réduction drastique du plastique dans toute notre chaîne de valeur belge.</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-[#c29d59] font-serif font-bold text-2xl">Production Flex</h3>
              <p className="text-stone-400 font-light leading-relaxed text-sm">Flexibilité totale sur les volumes, de la petite série pour événements aux grandes séries hôtelières.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
