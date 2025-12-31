
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Search, Info, Flame, Droplets, X, Plus, Minus, ShoppingCart, Check } from 'lucide-react';
import { useAuth } from '../App';
import { Product } from '../types';

const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Collection OALI',
    description: 'Pureté naturelle. Un design minimaliste en verre blanc.',
    fullDescription: 'La collection OALI incarne la simplicité et l\'élégance. Son verre blanc mat diffuse une lumière douce et apaisante. Parfaite pour les spas et les environnements épurés, elle offre une fragrance subtile de coton et de musc blanc.',
    category: 'Hotel',
    image: '/images/oali.jpg',
    basePrice: 35.00,
    specs: { burnTime: '60 h', weight: '240g', waxType: 'Végétal', notes: ['Coton', 'Musc Blanc', 'Jasmin'] }
  },
  {
    id: '2',
    name: 'Collection HORIANCE',
    description: 'Sophistication nocturne. Verre fumé noir et branding argenté.',
    fullDescription: 'HORIANCE est la signature des lieux d\'exception. Son contenant en verre noir profond et ses finitions luxueuses en font l\'accessoire idéal pour les bars d\'hôtels et les soirées exclusives. Notes envoûtantes d\'ambre et de cuir.',
    category: 'Event',
    image: '/images/horiance.jpg',
    basePrice: 42.00,
    specs: { burnTime: '55 h', weight: '230g', waxType: 'Soja', notes: ['Ambre', 'Cuir', 'Bois de Oud'] }
  },
  {
    id: '3',
    name: 'Collection SERENITY',
    description: 'Douceur minérale. Pot en céramique grès beige aux lignes épurées.',
    fullDescription: 'SERENITY est un retour à l\'essentiel. Son contenant en céramique artisanale au toucher velouté s\'intègre parfaitement dans les intérieurs modernes et zen. Une diffusion lente pour une ambiance apaisante.',
    category: 'Gift',
    image: '/images/serenity.jpg',
    basePrice: 29.50,
    specs: { burnTime: '45 h', weight: '200g', waxType: 'Soja', notes: ['Fleur de Coton', 'Lin', 'Musc'] }
  },
  {
    id: '4',
    name: 'Collection RASTELI',
    description: 'Art et Design. Céramique texturée aux motifs géométriques pastel.',
    fullDescription: 'Plus qu\'une bougie, RASTELI est un objet de décoration. Son contenant aux teintes pastel et aux reliefs géométriques attire le regard. Une pièce maîtresse pour les bureaux créatifs ou les boutiques design.',
    category: 'Office',
    image: '/images/rasteli.jpg',
    basePrice: 38.00,
    specs: { burnTime: '50 h', weight: '350g', waxType: 'Végétal', notes: ['Lotus', 'Thé Vert', 'Bambou'] }
  },
  {
    id: '5',
    name: 'Collection VAN REMOORTEL',
    description: 'Nature brute. Contenant en bois véritable pour une ambiance rustique.',
    fullDescription: 'Un retour aux sources avec VAN REMOORTEL. Chaque pièce est unique, habillée d\'écorce ou de bois brut. Elle diffuse une odeur boisée authentique qui transforme n\'importe quel espace en refuge forestier.',
    category: 'Hotel',
    image: '/images/van-remoortel.jpg',
    basePrice: 45.00,
    specs: { burnTime: '40 h', weight: '210g', waxType: 'Végétal', notes: ['Cèdre', 'Pin', 'Mousse de Chêne'] }
  },
];

const Products: React.FC = () => {
  const { user, addToCart, searchTerm, setSearchTerm } = useAuth();
  const [filter, setFilter] = useState<string>('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalQuantity, setModalQuantity] = useState<number>(1);
  const [addedItems, setAddedItems] = useState<Set<string>>(new Set());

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
      <section className="pt-40 pb-12 md:pt-52 md:pb-24 px-6 bg-[#fbfbf9]">
        <div className="max-w-[1400px] mx-auto">
          <div className="animate-fade-up relative">
            <span className="text-[#c29d59] text-[9px] md:text-[10px] font-bold tracking-[0.4em] uppercase mb-8 flex items-center gap-4">
              <span className="w-8 h-px bg-[#c29d59]"></span>
              Le Catalogue Partenaire
            </span>
            <h1 className="text-6xl md:text-[8rem] leading-[0.9] font-serif font-bold text-stone-900 tracking-tighter mb-8">
              Collections <br className="md:hidden" /> <span className="italic font-normal text-stone-400">Privées.</span>
            </h1>
            <p className="max-w-xl text-stone-500 font-light text-lg leading-relaxed ml-auto md:ml-32">
              Accédez à une sélection exclusive de créations olfactives conçues pour sublimer vos espaces et marquer les esprits de vos visiteurs.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-6 py-16 md:py-32">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10 mb-16 md:mb-20 border-b border-stone-200 pb-12">
          <div className="flex flex-wrap gap-x-6 md:gap-x-10 gap-y-4">
            {['All', 'Hotel', 'Event', 'Office', 'Gift'].map((id) => (
              <button
                key={id}
                onClick={() => setFilter(id)}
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
              type="text"
              placeholder="Rechercher..."
              className="w-full pl-8 pr-4 py-2 bg-transparent text-sm outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 md:gap-x-12 gap-y-16 md:gap-y-24">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group cursor-pointer" onClick={() => setSelectedProduct(product)}>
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
                  <button className="flex items-center gap-2 text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-[#c29d59]">
                    Fiche Produit <Info className="w-3 h-3" />
                  </button>
                </div>
                <div className="text-right">
                  {user ? (
                    <div className="text-lg md:text-xl font-serif font-bold text-stone-900">{product.basePrice.toFixed(2)}€</div>
                  ) : (
                    <Lock className="w-4 h-4 text-stone-200 ml-auto" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProduct && (
        <div className="fixed inset-0 z-[400] flex items-end sm:items-center justify-center px-0 sm:px-6">
          <div className="absolute inset-0 bg-stone-950/80 backdrop-blur-sm" onClick={() => setSelectedProduct(null)}></div>
          <div className="relative w-full max-w-5xl bg-white rounded-t-[2.5rem] sm:rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[95vh] sm:max-h-[90vh] animate-fade-up">
            <button onClick={() => setSelectedProduct(null)} className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 p-2 bg-stone-100 sm:bg-white/20 rounded-full text-stone-900 transition-colors">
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
