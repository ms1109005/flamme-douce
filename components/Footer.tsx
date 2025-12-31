
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Linkedin, ArrowUpRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-950 text-stone-400 pt-32 pb-12 px-6">
      <div className="max-w-[1800px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">

          <div className="lg:col-span-5 space-y-10">
            <Link to="/" className="block">
              <img src="/images/logo.png" alt="Flamme Douce" className="h-16 md:h-20 w-auto object-contain brightness-0 invert opacity-80" />
            </Link>
            <p className="text-lg font-light leading-relaxed max-w-md">
              Maison de haute parfumerie d'ambiance dédiée aux professionnels. Nous créons des expériences sensorielles inoubliables par le biais de l'artisanat d'exception.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-[#c29d59] hover:text-[#c29d59] transition-all"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-[#c29d59] hover:text-[#c29d59] transition-all"><Linkedin className="w-4 h-4" /></a>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-[10px] font-bold text-white uppercase tracking-[0.3em] mb-8">Navigation</h4>
            <ul className="space-y-4 text-xs font-medium uppercase tracking-widest">
              <li><Link to="/products" className="hover:text-[#c29d59] transition-colors flex items-center">Collections <ArrowUpRight className="ml-2 w-2 h-2" /></Link></li>
              <li><Link to="/about" className="hover:text-[#c29d59] transition-colors flex items-center">L'Atelier <ArrowUpRight className="ml-2 w-2 h-2" /></Link></li>
              <li><Link to="/contact" className="hover:text-[#c29d59] transition-colors flex items-center">Contact <ArrowUpRight className="ml-2 w-2 h-2" /></Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-[10px] font-bold text-white uppercase tracking-[0.3em] mb-8">Espace B2B</h4>
            <ul className="space-y-4 text-xs font-medium uppercase tracking-widest">
              <li><Link to="/login" className="hover:text-[#c29d59] transition-colors">Connexion Pro</Link></li>
              <li><Link to="/register" className="hover:text-[#c29d59] transition-colors">Devenir Partenaire</Link></li>
              <li><Link to="/dashboard" className="hover:text-[#c29d59] transition-colors">Gestion de compte</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-[10px] font-bold text-white uppercase tracking-[0.3em] mb-8">L'Atelier de Bruxelles</h4>
            <ul className="space-y-4 text-sm font-light">
              <li className="flex items-start"><MapPin className="w-4 h-4 mr-4 text-[#c29d59] shrink-0" /> Avenue Louise 145, 1000 Bruxelles, Belgique</li>
              <li className="flex items-center"><Phone className="w-4 h-4 mr-4 text-[#c29d59] shrink-0" /> +32 2 123 45 67</li>
              <li className="flex items-center"><Mail className="w-4 h-4 mr-4 text-[#c29d59] shrink-0" /> pro@flammedouce.be</li>
            </ul>
          </div>

        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-600">
          <p>&copy; {new Date().getFullYear()} Flamme Douce Bruxelles. Tous droits réservés.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-white transition-colors">CGV B2B</a>
            <a href="#" className="hover:text-white transition-colors">Politique Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
