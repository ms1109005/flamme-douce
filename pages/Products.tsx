
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Search, Info, Flame, Droplets, X, Plus, Minus, ShoppingCart, Check } from 'lucide-react';
import { useAuth } from '../App';
import { Product } from '../types';
import { PRODUCTS as MOCK_PRODUCTS } from '../data/products';
import { MaskedLines, Reveal, Stagger, StaggerItem } from '../components/Motion';


const Products: React.FC = () => {
  const { user, addToCart, searchTerm, setSearchTerm } = useAuth();
  const [filter, setFilter] = useState<string>('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalQuantity, setModalQuantity] = useState<number>(1);
  const [addedItems, setAddedItems] = useState<Set<string>>(new Set());

  /* The detail modal covers the page: lock what is behind it and let Escape
     close it, like every other overlay on the site. */
  useEffect(() => {
    if (!selectedProduct) return;
    document.body.classList.add('overlay-open');
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('overlay-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProduct]);

  const filteredProducts = MOCK_PRODUCTS.filter(p => {
    const matchesCategory = filter === 'All' || p.category === filter;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (product: Product, quantity: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    addToCart(product, quantity);
    setAddedItems(prev => new Set(prev).add(product.id));
    setTimeout(() => {
      setAddedItems(prev => {
        const next = new Set(prev);
        next.delete(product.id);
        return next;
      });
    }, 2000);
  };

  return (
    <div className="bg-[#fbfbf9] min-h-screen">
      <section className="pt-40 pb-10 md:pt-52 md:pb-14 px-6 bg-[#fbfbf9]">
        <div className="max-w-[1400px] mx-auto">
          <div className="animate-fade-up relative">
            <span className="text-[#c29d59] text-[9px] md:text-[10px] font-bold tracking-[0.4em] uppercase mb-8 flex items-center gap-4">
              <span className="w-8 h-px bg-[#c29d59]"></span>
              Le Catalogue Partenaire
            </span>
            <h1 className="text-6xl md:text-[8rem] leading-[0.9] font-serif font-bold text-stone-900 tracking-tighter mb-8">
              <MaskedLines
                lines={[
                  <span key="l1">Collections <span className="italic font-normal text-stone-400">Privées.</span></span>,
                ]}
              />
            </h1>
            <p className="max-w-xl text-stone-500 font-light text-lg leading-relaxed ml-auto md:ml-32">
              Accédez à une sélection exclusive de créations olfactives conçues pour sublimer vos espaces et marquer les esprits de vos visiteurs.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-6 pt-8 pb-16 md:pt-12 md:pb-32">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10 mb-16 md:mb-20 border-b border-stone-200 pb-12">
          <div className="flex flex-wrap gap-x-6 md:gap-x-10 gap-y-4">
            {['All', 'Hotel', 'Event', 'Office', 'Gift'].map((id) => (
              <button
                key={id}
                onClick={() => setFilter(id)}
                aria-pressed={filter === id}
                className={`text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] transition-all relative pb-2 ${filter === id ? 'text-[#c29d59]' : 'text-stone-400 hover:text-stone-900'
                  }`}
              >
                {id === 'All' ? 'Toutes les créations' : id}
                {filter === id && <span className="absolute bottom-0 left-0 w-full h-px bg-[#c29d59]"></span>}
              </button>
            ))}
          </div>
          <div className="relative w-full lg:w-72 border-b border-stone-200">
            <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-300" />
            <input
              type="search"
              aria-label="Rechercher une collection"
              placeholder="Rechercher..."
              className="w-full pl-8 pr-4 py-2 bg-transparent text-sm outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <p className="mb-12 text-[9px] font-bold uppercase tracking-[0.3em] text-stone-300" aria-live="polite">
          {filteredProducts.length} création{filteredProducts.length > 1 ? 's' : ''}
        </p>

        {filteredProducts.length === 0 ? (
          <div className="py-24 md:py-32 text-center border-t border-stone-100">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-4">Aucune création</h2>
            <p className="text-stone-400 font-light mb-10">
              Rien ne correspond à cette recherche dans cette catégorie.
            </p>
            <button
              onClick={() => { setSearchTerm(''); setFilter('All'); }}
              className="px-8 py-3 rounded-full border border-stone-200 text-[10px] font-bold uppercase tracking-widest text-stone-600 hover:border-stone-900 hover:text-stone-900 transition-colors"
            >
              Voir toutes les collections
            </button>
          </div>
        ) : (
        <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 md:gap-x-12 gap-y-16 md:gap-y-24">
          {filteredProducts.map((product) => (
            <StaggerItem key={product.id}>
            <div
              role="button"
              tabIndex={0}
              aria-label={`Voir la fiche de ${product.name}`}
              onClick={() => setSelectedProduct(product)}
              onKeyDown={(e) => {
                if (e.key !== 'Enter' && e.key !== ' ') return;
                e.preventDefault();
                setSelectedProduct(product);
              }}
              className="group cursor-pointer rounded-sm h-full"
            >
              <div className="aspect-[4/5] overflow-hidden mb-6 md:mb-8 relative bg-stone-100 rounded-sm">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/95 backdrop-blur-md text-[8px] font-bold tracking-[0.2em] uppercase rounded-full text-stone-900">{product.category}</span>
                </div>
              </div>
              <div className="flex justify-between items-start px-2">
                <div>
                  <h3 className="text-lg md:text-xl font-serif font-bold text-stone-900 mb-1 md:mb-2">{product.name}</h3>
                  <p className="text-stone-400 text-[10px] md:text-xs font-light line-clamp-1 mb-3 md:mb-4">{product.description}</p>
                  <span className="flex items-center gap-2 text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-[#c29d59] group-hover:gap-3 transition-all">
                    Fiche Produit <Info className="w-3 h-3" />
                  </span>
                </div>
                <div className="text-right shrink-0 pl-4">
                  {user ? (
                    <>
                      <div className="text-lg md:text-xl font-serif font-bold text-stone-900 mb-3">{product.basePrice.toFixed(2)}€</div>
                      {/* A partner restocking should not have to open the sheet
                          for a reference they already know. */}
                      <button
                        onClick={(e) => handleAddToCart(product, 6, e)}
                        aria-label={`Ajouter 6 ${product.name} au devis`}
                        className={`whitespace-nowrap px-4 py-2 rounded-full border text-[8px] md:text-[9px] font-bold uppercase tracking-widest transition-all ${
                          addedItems.has(product.id)
                            ? 'bg-[#c29d59] border-[#c29d59] text-white'
                            : 'border-stone-200 text-stone-500 hover:border-stone-900 hover:text-stone-900'
                        }`}
                      >
                        {addedItems.has(product.id) ? 'Ajouté' : '+ 6 au devis'}
                      </button>
                    </>
                  ) : (
                    <Lock className="w-4 h-4 text-stone-200 ml-auto" />
                  )}
                </div>
              </div>
            </div>
            </StaggerItem>
          ))}
        </Stagger>
        )}
      </div>

      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProduct.name}
          className="fixed inset-0 z-[400] flex items-end sm:items-center justify-center px-0 sm:px-6"
        >
          <div className="absolute inset-0 bg-stone-950/80 backdrop-blur-sm" onClick={() => setSelectedProduct(null)}></div>
          <div className="relative w-full max-w-5xl bg-white rounded-t-[2.5rem] sm:rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[95vh] sm:max-h-[90vh] animate-fade-up">
            <button onClick={() => setSelectedProduct(null)} aria-label="Fermer la fiche produit" className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 p-2 bg-stone-100 sm:bg-white/80 backdrop-blur-sm hover:bg-white rounded-full text-stone-900 transition-colors">
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <div className="w-full md:w-1/2 h-64 sm:h-80 md:h-auto overflow-hidden shrink-0">
              <img src={selectedProduct.image} className="w-full h-full object-cover" alt={selectedProduct.name} />
            </div>

            <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16 overflow-y-auto">
              <span className="text-[#c29d59] text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.3em] mb-4 block">Collection {selectedProduct.category}</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-6">{selectedProduct.name}</h2>
              <p className="text-sm sm:text-base text-stone-500 font-light leading-relaxed mb-8 md:mb-10">{selectedProduct.fullDescription}</p>

              <div className="grid grid-cols-2 gap-6 md:gap-8 mb-10 md:mb-12">
                <div className="flex items-center gap-3">
                  <Flame className="w-4 h-4 text-[#c29d59]" />
                  <div>
                    <p className="text-[8px] font-bold text-stone-400 uppercase tracking-widest">Durée</p>
                    <p className="text-xs font-bold text-stone-900">{selectedProduct.specs.burnTime}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Droplets className="w-4 h-4 text-[#c29d59]" />
                  <div>
                    <p className="text-[8px] font-bold text-stone-400 uppercase tracking-widest">Poids</p>
                    <p className="text-xs font-bold text-stone-900">{selectedProduct.specs.weight}</p>
                  </div>
                </div>
              </div>

              {user ? (
                <div className="pt-6 md:pt-8 border-t border-stone-100">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6 mb-8">
                    <div>
                      <p className="text-[9px] font-bold text-stone-400 uppercase tracking-widest mb-1">Prix Unitaire HT</p>
                      <p className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">{selectedProduct.basePrice.toFixed(2)}€</p>
                    </div>
                    <div className="flex items-center border border-stone-200 rounded-full overflow-hidden bg-stone-50 h-12">
                      <button onClick={() => setModalQuantity(Math.max(1, modalQuantity - 1))} className="px-4 text-stone-400"><Minus className="w-3 h-3" /></button>
                      <input type="number" value={modalQuantity} onChange={(e) => setModalQuantity(parseInt(e.target.value) || 1)} className="w-12 text-center text-sm font-bold bg-transparent outline-none" />
                      <button onClick={() => setModalQuantity(modalQuantity + 1)} className="px-4 text-stone-400"><Plus className="w-3 h-3" /></button>
                    </div>
                  </div>

                  <button
                    onClick={() => handleAddToCart(selectedProduct, modalQuantity)}
                    className={`w-full py-5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-500 shadow-xl ${addedItems.has(selectedProduct.id) ? 'bg-green-600 text-white' : 'bg-stone-900 text-white hover:bg-[#c29d59]'
                      }`}
                  >
                    {addedItems.has(selectedProduct.id) ? (
                      <span className="flex items-center justify-center gap-2"><Check className="w-4 h-4" /> Ajouté au devis</span>
                    ) : (
                      <span className="flex items-center justify-center gap-2"><ShoppingCart className="w-4 h-4" /> Commander {modalQuantity} unités</span>
                    )}
                  </button>
                </div>
              ) : (
                <Link to="/login" className="block w-full text-center py-5 bg-stone-900 text-white rounded-full text-[10px] font-bold uppercase tracking-[0.2em]">
                  Se connecter pour commander
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
