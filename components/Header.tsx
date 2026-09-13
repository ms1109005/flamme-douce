
import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, User as UserIcon, ShoppingBag, Search, Trash2, Plus, Minus, ChevronDown, LayoutDashboard, LogOut, CheckCircle2, ArrowRight } from 'lucide-react';
import { useAuth } from '../App';

const Header: React.FC = () => {
  const { user, logout, cart, removeFromCart, updateQuantity, searchTerm, setSearchTerm, placeOrder } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isOrderConfirmed, setIsOrderConfirmed] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      setIsCartOpen(false);
      setIsSearchOpen(false);
      setIsUserMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!isUserMenuOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (userMenuRef.current?.contains(event.target as Node)) return;
      setIsUserMenuOpen(false);
    };
    window.addEventListener('pointerdown', onPointerDown);
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, [isUserMenuOpen]);

  /* The field has to be focused once the panel is actually on screen. */
  useEffect(() => {
    if (!isSearchOpen) return;
    const id = window.setTimeout(() => searchInputRef.current?.focus(), 120);
    return () => window.clearTimeout(id);
  }, [isSearchOpen]);

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault();
    setIsSearchOpen(false);
    navigate('/products');
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fermeture automatique lors du changement de page
  useEffect(() => {
    setIsOpen(false);
    setIsCartOpen(false);
    setIsSearchOpen(false);
    setIsUserMenuOpen(false);
    setIsOrderConfirmed(false);
    document.body.style.overflow = 'unset';
  }, [location]);

  // Bloquer le scroll quand un menu est ouvert
  useEffect(() => {
    if (isOpen || isCartOpen || isSearchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen, isCartOpen, isSearchOpen]);

  const navLinks = [
    { name: 'Collections', path: '/products' },
    { name: 'L\'Atelier', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isHome = location.pathname === '/';
  const headerTheme = isHome && !isScrolled ? 'text-white' : 'text-stone-900';
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => acc + (item.basePrice * item.quantity), 0);

  const handleCheckout = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    placeOrder();
    setIsOrderConfirmed(true);
    setTimeout(() => {
      setIsOrderConfirmed(false);
      setIsCartOpen(false);
      navigate('/dashboard');
    }, 2000);
  };

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-[100] transition-all duration-500 ${isScrolled
        ? 'py-3 md:py-4 glass-header border-b border-stone-200/40 shadow-sm'
        : `py-6 md:py-8 ${isHome ? 'bg-transparent' : 'bg-white'}`
        }`}>
        <div className="max-w-[1900px] mx-auto px-4 md:px-8 lg:px-12 flex items-center justify-between">

          {/* LOGO */}
          <div className="flex-shrink-0">
            <Link to="/" className="block">
              <img src="/images/logo.png" alt="Flamme Douce" className="h-20 md:h-28 w-auto object-contain" />
            </Link>
          </div>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center space-x-10 xl:space-x-14">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link-underline text-[10px] font-bold uppercase tracking-[0.4em] transition-all duration-300 ${location.pathname === link.path
                  ? 'text-[#c29d59] nav-link-active'
                  : `${isHome && !isScrolled ? 'text-white/80 hover:text-white' : 'text-stone-400 hover:text-stone-950'}`
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* ACTIONS */}
          <div className="flex items-center space-x-4 md:space-x-8">
            <button
              onClick={() => setIsSearchOpen(true)}
              aria-label="Rechercher une collection"
              className={`${headerTheme} opacity-70 hover:opacity-100 transition-opacity hidden sm:block p-1`}
            >
              <Search className="w-4 h-4" />
            </button>

            <div className="flex items-center space-x-4 md:space-x-6">
              {user ? (
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    aria-expanded={isUserMenuOpen}
                    aria-haspopup="menu"
                    aria-label="Menu du compte partenaire"
                    className={`flex items-center space-x-2 md:space-x-3 text-[10px] font-bold uppercase tracking-widest ${headerTheme} hover:text-[#c29d59] transition-colors`}
                  >
                    <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-[#c29d59]/10 flex items-center justify-center">
                      <UserIcon className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#c29d59]" />
                    </div>
                    <span className="hidden xl:inline max-w-[120px] truncate">{user.company.name}</span>
                    <ChevronDown className={`w-3 h-3 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-4 w-56 md:w-64 bg-white border border-stone-100 shadow-2xl rounded-2xl p-3 md:p-4 animate-fade-up">
                      <div className="pb-3 md:pb-4 mb-3 md:mb-4 border-b border-stone-50">
                        <p className="text-[8px] md:text-[9px] font-bold text-stone-300 uppercase tracking-widest mb-1">Espace Partenaire</p>
                        <p className="text-xs font-bold text-stone-900 truncate">{user.company.managerName}</p>
                      </div>
                      <div className="space-y-1">
                        <Link to="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-stone-50 text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-stone-600 hover:text-[#c29d59] transition-all">
                          <LayoutDashboard className="w-4 h-4" /> Dashboard
                        </Link>
                        <button
                          onClick={logout}
                          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-red-50 text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-stone-400 hover:text-red-500 transition-all text-left"
                        >
                          <LogOut className="w-4 h-4" /> Déconnexion
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link to="/login" className={`hidden sm:block text-[9px] md:text-[10px] font-bold uppercase tracking-widest px-5 md:px-6 py-2 border rounded-full transition-all duration-500 ${isHome && !isScrolled
                  ? 'text-white border-white/20 hover:bg-white hover:text-stone-900'
                  : 'text-stone-900 border-stone-200 hover:border-stone-900'
                  }`}>
                  Accès Pro
                </Link>
              )}

              <button
                onClick={() => setIsCartOpen(true)}
                aria-label={cartCount > 0 ? `Devis en cours, ${cartCount} article${cartCount > 1 ? 's' : ''}` : 'Devis en cours, vide'}
                className={`relative p-1 ${headerTheme}`}
              >
                <ShoppingBag className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.5} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#c29d59] text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              <button onClick={() => setIsOpen(true)} aria-label="Ouvrir le menu" className={`lg:hidden p-1 ${headerTheme}`}>
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* SEARCH PANEL */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Rechercher une collection"
        aria-hidden={!isSearchOpen}
        {...(isSearchOpen ? {} : { inert: true })}
        className={`fixed inset-0 z-[250] transition-opacity duration-500 ${isSearchOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <div className="absolute inset-0 bg-stone-950/50 backdrop-blur-sm" onClick={() => setIsSearchOpen(false)} />
        <div className={`relative bg-[#fbfbf9] shadow-2xl transition-transform duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] ${isSearchOpen ? 'translate-y-0' : '-translate-y-full'}`}>
          <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
            <div className="flex justify-between items-start mb-10">
              <span className="text-[#c29d59] text-[9px] font-bold tracking-[0.4em] uppercase flex items-center gap-4">
                <span className="w-8 h-px bg-[#c29d59]" />
                Recherche
              </span>
              <button
                onClick={() => setIsSearchOpen(false)}
                aria-label="Fermer la recherche"
                className="p-2 text-stone-400 hover:text-stone-900 bg-white rounded-full transition-colors border border-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={submitSearch}>
              <label htmlFor="site-search" className="sr-only">Rechercher une collection</label>
              <div className="flex items-center gap-6 border-b border-stone-200 pb-6">
                <Search className="w-6 h-6 text-stone-300 shrink-0" strokeWidth={1.5} />
                <input
                  id="site-search"
                  ref={searchInputRef}
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="OALI, HORIANCE, SERENITY..."
                  className="flex-grow bg-transparent text-2xl md:text-4xl font-serif text-stone-900 placeholder:text-stone-300 outline-none"
                />
                <button
                  type="submit"
                  aria-label="Voir les résultats"
                  className="shrink-0 w-12 h-12 rounded-full bg-stone-900 text-white flex items-center justify-center hover:bg-[#c29d59] transition-colors"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </form>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-stone-300 mr-2">Suggestions</span>
              {['OALI', 'HORIANCE', 'SERENITY', 'RASTELI'].map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => { setSearchTerm(term); setIsSearchOpen(false); navigate('/products'); }}
                  className="px-5 py-2 rounded-full border border-stone-200 text-[10px] font-bold uppercase tracking-widest text-stone-500 hover:border-stone-900 hover:text-stone-900 transition-colors"
                >
                  {term}
                </button>
              ))}
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  className="px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest text-stone-400 hover:text-red-500 transition-colors"
                >
                  Effacer
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE MENU OVERLAY */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu principal"
        aria-hidden={!isOpen}
        {...(isOpen ? {} : { inert: true })}
        className={`fixed inset-0 z-[200] bg-stone-950 transition-all duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] flex flex-col ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'}`}
      >
        <div className="p-6 flex justify-between items-center shrink-0">
          <img src="/images/logo.png" alt="Flamme Douce" className="h-10 w-auto object-contain brightness-0 invert" />
          <button onClick={() => setIsOpen(false)} aria-label="Fermer le menu" className="text-white p-2 bg-white/5 rounded-full"><X className="w-7 h-7" /></button>
        </div>
        <div className="flex-grow flex flex-col justify-center px-10 overflow-y-auto no-scrollbar py-12">
          <nav className="flex flex-col space-y-6 md:space-y-10">
            {navLinks.map((link, i) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-4xl md:text-6xl font-serif font-bold text-white hover:text-[#c29d59] transition-all transform hover:translate-x-4 duration-500"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {link.name}
              </Link>
            ))}
            {!user && (
              <Link to="/login" className="text-xl font-bold uppercase tracking-[0.3em] text-[#c29d59] pt-6">Accès Professionnel</Link>
            )}
          </nav>
        </div>
        <div className="p-10 border-t border-white/5 shrink-0 text-white/40 text-[9px] font-bold uppercase tracking-widest">
          Bruxelles • Namur • Anvers • Gand
        </div>
      </div>

      {/* CART DRAWER - Fully Responsive */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Votre devis B2B"
        aria-hidden={!isCartOpen}
        {...(isCartOpen ? {} : { inert: true })}
        className={`fixed inset-0 z-[300] transition-all duration-500 ${isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <div className="absolute inset-0 bg-stone-950/40 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
        <div className={`absolute right-0 top-0 bottom-0 w-full sm:w-[450px] bg-white shadow-2xl transition-transform duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] flex flex-col ${isCartOpen ? 'translate-x-0' : 'translate-x-full'
          }`}>
          {isOrderConfirmed ? (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center animate-fade-up">
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-500" />
              </div>
              <h2 className="text-2xl font-serif font-bold text-stone-900 mb-3">Commande Validée</h2>
              <p className="text-sm text-stone-400 font-light leading-relaxed">Redirection vers votre espace client...</p>
            </div>
          ) : (
            <>
              <div className="p-6 md:p-8 flex justify-between items-center border-b border-stone-50 shrink-0">
                <h2 className="text-xl md:text-2xl font-serif font-bold text-stone-900">Devis B2B <span className="text-stone-300 font-light ml-2">({cartCount})</span></h2>
                <button onClick={() => setIsCartOpen(false)} aria-label="Fermer le devis" className="p-2 text-stone-400 hover:text-stone-900 bg-stone-50 rounded-full transition-colors">
                  <X className="w-5 h-5" strokeWidth={2} />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto no-scrollbar p-6 md:p-8 space-y-8">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-20">
                    <ShoppingBag className="w-12 h-12 text-stone-100 mb-6" strokeWidth={1.5} />
                    <p className="text-stone-400 font-light italic text-sm mb-8">Votre sélection pro est vide.</p>
                    <button
                      onClick={() => { setIsCartOpen(false); navigate('/products'); }}
                      className="px-8 py-3 rounded-full border border-stone-200 text-[10px] font-bold uppercase tracking-widest text-stone-600 hover:border-stone-900 hover:text-stone-900 transition-colors"
                    >
                      Parcourir les collections
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="flex gap-4 md:gap-6">
                      <div className="w-20 h-24 md:w-24 md:h-32 bg-stone-100 rounded-lg overflow-hidden shrink-0">
                        <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                      </div>
                      <div className="flex-grow flex flex-col justify-between py-1">
                        <div>
                          <div className="flex justify-between items-start">
                            <h4 className="text-sm font-bold text-stone-900 leading-tight">{item.name}</h4>
                            <button onClick={() => removeFromCart(item.id)} aria-label={`Retirer ${item.name}`} className="text-stone-300 hover:text-red-500 p-1"><Trash2 className="w-3.5 h-3.5" /></button>
                          </div>
                          <p className="text-[9px] text-stone-400 uppercase tracking-widest mt-1">{item.category}</p>
                        </div>
                        <div className="flex justify-between items-center mt-4">
                          <div className="flex items-center border border-stone-100 rounded-full px-2 bg-stone-50">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label={`Retirer une unité de ${item.name}`} className="p-1.5 text-stone-400 hover:text-stone-900 transition-colors"><Minus className="w-3 h-3" /></button>
                            <span className="w-7 text-center text-xs font-bold text-stone-900">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label={`Ajouter une unité de ${item.name}`} className="p-1.5 text-stone-400 hover:text-stone-900 transition-colors"><Plus className="w-3 h-3" /></button>
                          </div>
                          <span className="text-sm font-serif font-bold text-stone-900">{(item.basePrice * item.quantity).toFixed(2)}€</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 md:p-8 border-t border-stone-50 bg-stone-50/50 space-y-6 shrink-0">
                  <div className="flex justify-between items-end">
                    <p className="text-[9px] font-bold text-stone-400 uppercase tracking-[0.2em]">Total Estimé HT</p>
                    <p className="text-2xl md:text-3xl font-serif font-bold text-stone-900">{cartTotal.toFixed(2)}€</p>
                  </div>
                  <button
                    onClick={handleCheckout}
                    className="w-full bg-stone-900 text-white py-4 md:py-5 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-[#c29d59] transition-all shadow-xl shadow-stone-900/10"
                  >
                    Confirmer la sélection
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Header;
