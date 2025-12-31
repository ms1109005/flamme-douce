
import React, { useState, createContext, useContext, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { User, Company, Product, CartItem, Order, OrderStatus } from './types';

// --- Components ---
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

// --- Layout Wrapper for conditional Header/Footer ---
const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isAuthPage = ['/login', '/register'].includes(location.pathname);

  return (
    <div className="flex flex-col min-h-screen">
      {!isAuthPage && <Header />}
      <main className="flex-grow">
        {children}
      </main>
      {!isAuthPage && <Footer />}
    </div>
  );
};

// --- Scroll To Top Utility ---
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    });
  }, [pathname]);
  return null;
};

// --- Context ---
interface AuthContextType {
  user: User | null;
  login: (email: string, pass: string) => boolean;
  register: (companyData: Company, email: string, pass: string) => void;
  logout: () => void;
  updateProfile: (updated: Company) => void;
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, q: number) => void;
  clearCart: () => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  orders: Order[];
  placeOrder: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('flamme_douce_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('flamme_douce_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('flamme_douce_orders');
    return saved ? JSON.parse(saved) : [
      { id: 'FD-2024-4892', date: '12 Oct 2023', total: 452.40, quantity: 24, status: OrderStatus.DELIVERED, estimatedDelivery: '15 Oct 2023', items: [], trackingNumber: 'BE-TRK-772819' },
      { id: 'FD-2024-5012', date: '05 Nov 2023', total: 1240.00, quantity: 60, status: OrderStatus.SHIPPED, estimatedDelivery: '10 Nov 2023', items: [], trackingNumber: 'BE-TRK-990123' },
    ];
  });

  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    localStorage.setItem('flamme_douce_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('flamme_douce_orders', JSON.stringify(orders));
  }, [orders]);

  const login = (email: string, pass: string): boolean => {
    const mockUser: User = {
      id: 'u1',
      email: email || 'partenaire.demo@flammedouce.be',
      company: {
        id: 'c1',
        name: 'Hôtel des Galeries',
        managerName: 'Pierre Janssens',
        address: 'Galerie du Roi 7, 1000 Bruxelles, Belgique',
        email: 'contact@galeries.be',
        phone: '+32 2 511 62 90',
        vatNumber: 'BE 0123.456.789'
      }
    };
    setUser(mockUser);
    localStorage.setItem('flamme_douce_user', JSON.stringify(mockUser));
    return true;
  };

  const register = (companyData: Company, email: string) => {
    const newUser: User = { id: 'u' + Date.now(), email, company: companyData };
    setUser(newUser);
    localStorage.setItem('flamme_douce_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('flamme_douce_user');
  };

  const updateProfile = (updated: Company) => {
    if (user) {
      const newUser = { ...user, company: updated };
      setUser(newUser);
      localStorage.setItem('flamme_douce_user', JSON.stringify(newUser));
    }
  };

  const addToCart = (product: Product, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item);
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, q: number) => {
    if (q < 1) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item => item.id === productId ? { ...item, quantity: q } : item));
  };

  const clearCart = () => setCart([]);

  const placeOrder = () => {
    if (cart.length === 0) return;
    
    const total = cart.reduce((acc, item) => acc + (item.basePrice * item.quantity), 0);
    const quantity = cart.reduce((acc, item) => acc + item.quantity, 0);
    const now = new Date();
    const delivery = new Date();
    delivery.setDate(now.getDate() + 5);

    const newOrder: Order = {
      id: `FD-${now.getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      date: now.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }),
      total,
      quantity,
      status: OrderStatus.IN_PROGRESS,
      estimatedDelivery: delivery.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }),
      items: [...cart],
      trackingNumber: `BE-TRK-${Math.floor(100000 + Math.random() * 899999)}`
    };

    setOrders(prev => [newOrder, ...prev]);
    clearCart();
  };

  return (
    <AuthContext.Provider value={{ 
      user, login, register, logout, updateProfile, 
      cart, addToCart, removeFromCart, updateQuantity, clearCart,
      searchTerm, setSearchTerm,
      orders, placeOrder
    }}>
      <HashRouter>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
            <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <Register />} />
            <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
          </Routes>
        </Layout>
      </HashRouter>
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};

export default App;
