
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import { Order, OrderStatus } from '../types';
import { jsPDF } from 'jspdf';
import {
  Package,
  User as UserIcon,
  LogOut,
  LayoutDashboard,
  History,
  Settings,
  ChevronRight,
  Download,
  Bell,
  Calendar,
  Truck,
  Box,
  CreditCard,
  ShieldCheck,
  TrendingUp,
  MapPin,
  Clock,
  CheckCircle2,
  X,
  ChevronDown,
  ChevronUp,
  FileText,
  MapPinned
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user, logout, updateProfile, orders } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'profile'>('overview');
  const [profileData, setProfileData] = useState(user?.company);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  if (!user || !profileData) return null;

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.DELIVERED: return 'text-green-600 bg-green-50';
      case OrderStatus.SHIPPED: return 'text-[#c29d59] bg-[#c29d59]/5';
      case OrderStatus.IN_PROGRESS: return 'text-blue-500 bg-blue-50';
      default: return 'text-stone-400 bg-stone-50';
    }
  };

  const handleDownloadInvoice = (order: Order) => {
    const doc = new jsPDF();

    // Brand Header
    doc.setTextColor(30, 25, 20);
    doc.setFont('times', 'bold');
    doc.setFontSize(24);
    doc.text("Flamme Douce", 20, 20);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(100);
    doc.text("Maison de Haute Parfumerie", 20, 26);
    doc.text("Avenue Louise 145, 1000 Bruxelles", 20, 31);
    doc.text("TVA: BE 0899.765.432", 20, 36);

    // Invoice Meta
    doc.setTextColor(30);
    doc.setFontSize(20);
    doc.text("FACTURE", 150, 20, { align: 'right' });

    doc.setFontSize(10);
    doc.text(`N° : ${order.id}`, 190, 30, { align: 'right' });
    doc.text(`Date : ${order.date}`, 190, 35, { align: 'right' });

    // Client Info
    doc.setFontSize(10);
    doc.setTextColor(150);
    doc.text("Facturé à :", 20, 55);

    doc.setTextColor(30);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text(user?.company.name || 'Client', 20, 62);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    const addressLines = doc.splitTextToSize(user?.company.address || '', 80);
    doc.text(addressLines, 20, 67);
    doc.text(`TVA: ${user?.company.vatNumber}`, 20, 67 + (addressLines.length * 5));

    // Table Header
    let y = 95;
    doc.setFillColor(245, 245, 240);
    doc.rect(20, y - 5, 170, 8, 'F');

    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(30);
    doc.text("DÉSIGNATION", 25, y);
    doc.text("QTÉ", 115, y, { align: 'center' });
    doc.text("P.U. HT", 145, y, { align: 'right' });
    doc.text("TOTAL HT", 185, y, { align: 'right' });

    // Table Content
    y += 12;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(60);

    if (order.items && order.items.length > 0) {
      order.items.forEach(item => {
        doc.text(item.name, 25, y);
        doc.text(item.quantity.toString(), 115, y, { align: 'center' });
        doc.text(item.basePrice.toFixed(2) + " €", 145, y, { align: 'right' });
        doc.text((item.basePrice * item.quantity).toFixed(2) + " €", 185, y, { align: 'right' });
        y += 8;
      });
    } else {
      doc.text("Lot de bougies (Détail non disponible pour les anciennes commandes)", 25, y);
      y += 8;
    }

    // Divider
    y += 5;
    doc.setDrawColor(200);
    doc.line(20, y, 190, y);

    // Totals
    y += 10;
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(30);
    doc.setFontSize(12);
    doc.text("TOTAL HT", 145, y, { align: 'right' });
    doc.text(order.total.toFixed(2) + " €", 185, y, { align: 'right' });

    y += 8;
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text("TVA (21%)", 145, y, { align: 'right' });
    doc.text((order.total * 0.21).toFixed(2) + " €", 185, y, { align: 'right' });

    y += 10;
    doc.setFontSize(14);
    doc.setTextColor(30);
    doc.text("TOTAL TTC", 145, y, { align: 'right' });
    doc.text((order.total * 1.21).toFixed(2) + " €", 185, y, { align: 'right' });

    // Footer
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text("Merci de votre confiance.", 105, 280, { align: 'center' });
    doc.text("Flamme Douce SRL - BE 0899.765.432 - RPM Bruxelles", 105, 285, { align: 'center' });

    doc.save(`Facture_FlammeDouce_${order.id}.pdf`);
  };

  const stats = useMemo(() => {
    const count = orders.length;
    const units = orders.reduce((acc, curr) => acc + curr.quantity, 0);
    const spent = orders.reduce((acc, curr) => acc + curr.total, 0);
    const active = orders.filter(o => o.status !== OrderStatus.DELIVERED).length;
    return { count, units, spent, active };
  }, [orders]);

  return (
    <div className="bg-[#fbfbf9] min-h-screen pt-24 md:pt-32 pb-24 selection:bg-[#c29d59]/30">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12">

        {/* HEADER */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-12 md:mb-16 animate-fade-up">
          <div className="space-y-2 md:space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-6 md:w-8 h-px bg-[#c29d59]"></div>
              <span className="text-[#c29d59] text-[9px] md:text-[10px] font-bold uppercase tracking-[0.3em] md:tracking-[0.4em]">Espace Partenaire Certifié</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-7xl font-serif font-bold text-stone-900 leading-tight tracking-tighter">
              Espace <span className="italic font-normal text-stone-400">{user.company.name}</span>
            </h1>
          </div>

          <div className="flex items-center gap-4 md:gap-6 w-full lg:w-auto">
            <div className="p-2.5 md:p-3 bg-white rounded-full shadow-sm border border-stone-100 relative">
              <Bell className="w-4 md:w-5 h-4 md:h-5 text-stone-400" />
              {stats.active > 0 && <span className="absolute top-2 right-2 w-2 h-2 bg-[#c29d59] rounded-full border-2 border-white"></span>}
            </div>
            <button
              onClick={() => { logout(); navigate('/'); }}
              className="flex-grow lg:flex-none flex items-center justify-center gap-3 px-6 md:px-8 py-3 md:py-4 bg-stone-900 text-white rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-red-600 transition-all shadow-lg"
            >
              <LogOut className="w-4 h-4" /> Quitter
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">

          {/* NAVIGATION - Responsive Scrollable on small screens */}
          <nav className="lg:col-span-3 space-y-4 flex flex-col sm:flex-row lg:flex-col overflow-x-auto sm:overflow-x-visible lg:overflow-x-visible no-scrollbar pb-4 sm:pb-0">
            <div className="hidden lg:block bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-stone-100 mb-6 shrink-0">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-stone-50 rounded-xl flex items-center justify-center text-[#c29d59] border border-stone-100">
                  <UserIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-stone-900 truncate max-w-[120px]">{user.company.managerName}</h4>
                  <p className="text-[8px] text-stone-400 uppercase tracking-widest">ID: #FD-{user.id.slice(-4).toUpperCase()}</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-stone-50 rounded-2xl border border-stone-100">
                <div>
                  <p className="text-[7px] font-bold text-stone-400 uppercase tracking-widest">Actifs</p>
                  <p className="text-base font-serif font-bold text-stone-900">{stats.active}</p>
                </div>
                <Clock className="w-4 h-4 text-[#c29d59]" />
              </div>
            </div>

            {[
              { id: 'overview', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
              { id: 'orders', label: 'Commandes', icon: <History className="w-4 h-4" /> },
              { id: 'profile', label: 'Profil', icon: <Settings className="w-4 h-4" /> },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`flex-grow sm:flex-none flex items-center justify-between px-6 md:px-8 py-4 md:py-5 rounded-2xl text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] transition-all shrink-0 whitespace-nowrap ${activeTab === item.id
                    ? 'bg-stone-900 text-white shadow-xl lg:translate-x-3'
                    : 'text-stone-400 hover:text-stone-900 hover:bg-white'
                  }`}
              >
                <div className="flex items-center space-x-3 md:space-x-4">
                  {item.icon}
                  <span>{item.label}</span>
                </div>
                <ChevronRight className={`hidden lg:block w-3.5 h-3.5 ${activeTab === item.id ? 'text-[#c29d59]' : 'text-transparent'}`} />
              </button>
            ))}
          </nav>

          {/* MAIN CONTENT */}
          <div className="lg:col-span-9 space-y-8 md:space-y-12 animate-fade-up">

            {activeTab === 'overview' && (
              <>
                {/* KPI CARDS - Scroll on mobile */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
                  {[
                    { label: 'Lots', value: stats.count, icon: <Package className="w-4 h-4" /> },
                    { label: 'Unités', value: stats.units, icon: <Box className="w-4 h-4" /> },
                    { label: 'Total HT', value: `${stats.spent.toFixed(0)} €`, icon: <CreditCard className="w-4 h-4" /> },
                  ].map((stat, i) => (
                    <div key={i} className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-stone-100 hover:shadow-lg transition-all">
                      <div className="w-10 h-10 rounded-xl bg-stone-50 flex items-center justify-center text-[#c29d59] mb-6">
                        {stat.icon}
                      </div>
                      <div className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-1">{stat.value}</div>
                      <div className="text-[9px] font-bold text-stone-400 uppercase tracking-widest">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* ACTIVITY */}
                <div className="bg-white rounded-[2rem] md:rounded-[3rem] p-6 sm:p-10 lg:p-14 shadow-sm border border-stone-100">
                  <div className="flex justify-between items-center mb-8 md:mb-10">
                    <h3 className="text-xl md:text-2xl font-serif font-bold text-stone-900">Flux Logistiques</h3>
                    <button onClick={() => setActiveTab('orders')} className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-[#c29d59]">Voir tout</button>
                  </div>
                  <div className="space-y-4">
                    {orders.slice(0, 4).map((order) => (
                      <div
                        key={order.id}
                        onClick={() => setSelectedOrder(order)}
                        className="flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-6 p-5 md:p-6 border border-stone-50 rounded-2xl hover:bg-stone-50/50 cursor-pointer transition-all"
                      >
                        <div className="w-10 h-10 bg-white rounded-lg border border-stone-100 flex items-center justify-center text-[#c29d59] shadow-sm">
                          <Truck className="w-5 h-5" />
                        </div>
                        <div className="flex-grow grid grid-cols-2 md:grid-cols-3 gap-4 w-full">
                          <div className="flex flex-col">
                            <span className="text-[7px] font-bold text-stone-300 uppercase tracking-widest">Réf.</span>
                            <span className="text-[10px] md:text-xs font-bold text-stone-900">{order.id}</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[7px] font-bold text-stone-300 uppercase tracking-widest">Arrivée</span>
                            <span className="text-[10px] md:text-xs font-medium text-stone-600">{order.estimatedDelivery}</span>
                          </div>
                          <div className="flex items-center">
                            <span className={`px-3 py-1 rounded-full text-[7px] md:text-[8px] font-bold uppercase tracking-widest ${getStatusColor(order.status)}`}>
                              {order.status}
                            </span>
                          </div>
                        </div>
                        <ChevronRight className="hidden sm:block w-4 h-4 text-stone-200" />
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {activeTab === 'orders' && (
              <div className="bg-white rounded-[2rem] md:rounded-[3rem] shadow-sm border border-stone-100 overflow-hidden">
                <div className="p-8 md:p-10 lg:p-14 border-b border-stone-50 flex justify-between items-center">
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-stone-900">Commandes</h3>
                  <div className="hidden sm:flex items-center gap-3 px-6 py-2 bg-stone-50 rounded-full text-[9px] font-bold text-stone-600 uppercase tracking-widest">
                    {orders.length} lots enregistrés
                  </div>
                </div>
                <div className="divide-y divide-stone-50 overflow-x-auto">
                  {orders.map((order) => (
                    <div key={order.id} className="min-w-[600px] lg:min-w-0">
                      <div
                        className="px-8 lg:px-14 py-6 md:py-8 flex items-center justify-between cursor-pointer hover:bg-stone-50/50 transition-all"
                        onClick={() => setExpandedOrderId(expandedOrderId === order.id ? null : order.id)}
                      >
                        <div className="grid grid-cols-4 gap-4 md:gap-8 w-full max-w-4xl">
                          <div className="flex flex-col">
                            <span className="text-[8px] font-bold text-stone-300 uppercase tracking-widest">ID</span>
                            <span className="text-xs font-bold text-stone-900">{order.id}</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[8px] font-bold text-stone-300 uppercase tracking-widest">Date</span>
                            <span className="text-xs text-stone-500">{order.date}</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[8px] font-bold text-stone-300 uppercase tracking-widest">Total HT</span>
                            <span className="text-xs font-serif font-bold text-stone-900">{order.total.toFixed(2)}€</span>
                          </div>
                          <div className="flex items-center">
                            <span className={`px-3 py-1 rounded-full text-[8px] font-bold uppercase tracking-widest ${getStatusColor(order.status)}`}>
                              {order.status}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <button onClick={(e) => { e.stopPropagation(); setSelectedOrder(order); }} className="p-2 text-stone-300 hover:text-[#c29d59]"><Truck className="w-4 h-4" /></button>
                          {expandedOrderId === order.id ? <ChevronUp className="w-4 h-4 text-stone-300" /> : <ChevronDown className="w-4 h-4 text-stone-300" />}
                        </div>
                      </div>
                      {expandedOrderId === order.id && (
                        <div className="px-8 lg:px-14 pb-8 pt-2 animate-fade-up">
                          <div className="bg-stone-50/80 rounded-2xl p-6 border border-stone-100 flex flex-col md:flex-row justify-between items-center gap-6">
                            <div className="text-[10px] text-stone-400 font-medium">Colisage détaillé disponible sur demande.</div>
                            <div className="flex gap-4">
                              <button onClick={() => handleDownloadInvoice(order)} className="flex items-center gap-2 text-[9px] font-bold text-[#c29d59] uppercase tracking-widest"><Download className="w-3 h-3" /> Facture PDF</button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="animate-fade-up">
                <form onSubmit={(e) => { e.preventDefault(); updateProfile(profileData); alert("Profil mis à jour"); }} className="bg-white p-8 md:p-12 lg:p-16 rounded-[2rem] md:rounded-[3rem] shadow-sm border border-stone-100">
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-stone-900 mb-10 md:mb-14">Configuration Partenaire</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-12">
                    <div className="space-y-2">
                      <label className="text-[9px] font-bold text-stone-400 uppercase tracking-widest">Raison Sociale</label>
                      <input type="text" className="w-full py-3 border-b border-stone-100 bg-transparent text-lg md:text-xl font-serif font-bold text-stone-900 focus:border-[#c29d59] outline-none" value={profileData.name} onChange={(e) => setProfileData({ ...profileData, name: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] font-bold text-stone-400 uppercase tracking-widest">N° TVA</label>
                      <div className="py-3 border-b border-stone-50 text-stone-400 font-bold">{profileData.vatNumber}</div>
                    </div>
                  </div>
                  <div className="space-y-2 mb-12">
                    <label className="text-[9px] font-bold text-stone-400 uppercase tracking-widest">Adresse de Livraison</label>
                    <input type="text" className="w-full py-3 border-b border-stone-100 bg-transparent text-sm md:text-base font-medium text-stone-900 focus:border-[#c29d59] outline-none" value={profileData.address} onChange={(e) => setProfileData({ ...profileData, address: e.target.value })} />
                  </div>
                  <button type="submit" className="w-full sm:w-auto px-12 py-5 bg-stone-900 text-white rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[#c29d59] transition-all">Sauvegarder</button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* TRACKING MODAL - Full screen on mobile */}
      {selectedOrder && (
        <div className="fixed inset-0 z-[500] flex items-center justify-center sm:px-4 overflow-hidden">
          <div className="absolute inset-0 bg-stone-950/95 backdrop-blur-md" onClick={() => setSelectedOrder(null)}></div>
          <div className="relative w-full h-full sm:h-auto sm:max-w-3xl bg-white sm:rounded-[2.5rem] overflow-hidden shadow-2xl animate-fade-up flex flex-col">
            <button onClick={() => setSelectedOrder(null)} className="absolute top-6 right-6 z-20 p-3 bg-stone-50 rounded-full text-stone-400 hover:text-stone-900 transition-colors">
              <X className="w-6 h-6" />
            </button>
            <div className="flex-grow overflow-y-auto p-8 md:p-12 lg:p-16">
              <div className="flex items-center gap-6 mb-12">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-[#c29d59] rounded-2xl md:rounded-3xl flex items-center justify-center text-white shadow-lg">
                  <MapPinned className="w-6 md:w-8 h-6 md:h-8" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-4xl font-serif font-bold text-stone-900">Suivi Logistique</h2>
                  <p className="text-[9px] md:text-[10px] font-bold text-stone-400 uppercase tracking-widest mt-1">Lot n° : {selectedOrder.id}</p>
                </div>
              </div>

              {/* TIMELINE */}
              <div className="relative space-y-12 mb-16 pl-4">
                <div className="absolute left-[19px] top-2 bottom-2 w-[2px] bg-stone-100"></div>
                {[
                  { label: 'Validation Lot', date: selectedOrder.date, done: true, active: true },
                  { label: 'Sortie Atelier', date: selectedOrder.date, done: true, active: true },
                  { label: 'Acheminement Hub', date: 'En transit', done: selectedOrder.status === OrderStatus.DELIVERED, active: selectedOrder.status !== OrderStatus.IN_PROGRESS },
                  { label: 'Livraison Finale', date: selectedOrder.estimatedDelivery, done: selectedOrder.status === OrderStatus.DELIVERED, active: selectedOrder.status === OrderStatus.DELIVERED }
                ].map((step, i) => (
                  <div key={i} className={`relative pl-14 flex flex-col transition-all ${step.active ? 'opacity-100' : 'opacity-20'}`}>
                    <div className={`absolute left-0 w-10 h-10 rounded-full border-4 border-white flex items-center justify-center shadow-md ${step.done ? 'bg-green-500' : step.active ? 'bg-[#c29d59]' : 'bg-stone-100'}`}>
                      {step.done ? <CheckCircle2 className="w-5 h-5 text-white" /> : <div className="w-2.5 h-2.5 rounded-full bg-white"></div>}
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-sm md:text-base font-bold text-stone-900">{step.label}</h4>
                        <p className="text-[8px] md:text-[9px] text-stone-400 font-bold uppercase tracking-widest">{step.date}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-8 border-t border-stone-100 flex flex-col sm:flex-row justify-between items-center gap-8">
                <div className="flex items-center gap-4">
                  <MapPin className="w-5 h-5 text-stone-300" />
                  <div>
                    <p className="text-[8px] font-bold text-stone-300 uppercase tracking-widest mb-0.5">Point de déchargement</p>
                    <p className="text-[11px] font-bold text-stone-700">{user.company.address}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedOrder(null)} className="w-full sm:w-auto px-10 py-4 bg-stone-900 text-white rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-[#c29d59] transition-all">Fermer</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
