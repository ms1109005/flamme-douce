import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Box,
  CreditCard,
  Flame,
  Package,
  Sparkles,
  Truck,
} from 'lucide-react';
import { Order, OrderStatus, Product } from '../types';
import { findProduct } from '../data/products';
import { Counter, EASE, Reveal, Stagger, StaggerItem } from './Motion';

/** Hours of ambience one unit provides — the house figure, used for coverage. */
const BURN_HOURS = 55;
const MONTHS = 6;

const CATEGORY_LABEL: Record<Product['category'], string> = {
  Hotel: 'Hôtellerie',
  Event: 'Événementiel',
  Office: 'Bureaux',
  Gift: 'Cadeaux',
};

const orderDate = (order: Order) => new Date(order.placedAt ?? order.date);

const greeting = (hour: number) => {
  if (hour < 6) return 'Bonne nuit';
  if (hour < 12) return 'Bonjour';
  if (hour < 18) return 'Bel après-midi';
  return 'Bonsoir';
};

interface Props {
  companyName: string;
  managerName: string;
  orders: Order[];
  reordered: string | null;
  onReorder: (product: Product) => void;
  onOpenOrder: (order: Order) => void;
  onSeeAll: () => void;
  onBrowse: () => void;
}

const DashboardOverview: React.FC<Props> = ({
  companyName,
  managerName,
  orders,
  reordered,
  onReorder,
  onOpenOrder,
  onSeeAll,
  onBrowse,
}) => {
  const reduce = useReducedMotion();

  const data = useMemo(() => {
    const now = new Date();

    const units = orders.reduce((sum, o) => sum + o.quantity, 0);
    const spent = orders.reduce((sum, o) => sum + o.total, 0);

    /* Spend per month over the last six, oldest first — the order a chart
       reads in. */
    const months = Array.from({ length: MONTHS }, (_, index) => {
      const cursor = new Date(now.getFullYear(), now.getMonth() - (MONTHS - 1 - index), 1);
      const inMonth = orders.filter((o) => {
        const d = orderDate(o);
        return d.getFullYear() === cursor.getFullYear() && d.getMonth() === cursor.getMonth();
      });
      return {
        key: `${cursor.getFullYear()}-${cursor.getMonth()}`,
        label: cursor.toLocaleDateString('fr-BE', { month: 'short' }).replace('.', ''),
        total: inMonth.reduce((sum, o) => sum + o.total, 0),
        units: inMonth.reduce((sum, o) => sum + o.quantity, 0),
        isCurrent: index === MONTHS - 1,
      };
    });

    /* Last three months against the three before them: a purchasing manager
       cares about the direction, not the raw sum. */
    const recent = months.slice(3).reduce((sum, m) => sum + m.total, 0);
    const previous = months.slice(0, 3).reduce((sum, m) => sum + m.total, 0);
    const trend = previous ? Math.round(((recent - previous) / previous) * 100) : 0;

    /* What the mix looks like, by units. */
    const byCategory = new Map<Product['category'], number>();
    const byProduct = new Map<string, number>();
    for (const order of orders) {
      for (const item of order.items ?? []) {
        byCategory.set(item.category, (byCategory.get(item.category) ?? 0) + item.quantity);
        byProduct.set(item.id, (byProduct.get(item.id) ?? 0) + item.quantity);
      }
    }
    const catTotal = [...byCategory.values()].reduce((a, b) => a + b, 0) || 1;
    const categories = [...byCategory.entries()]
      .map(([id, quantity]) => ({
        id,
        label: CATEGORY_LABEL[id],
        quantity,
        share: Math.round((quantity / catTotal) * 100),
      }))
      .sort((a, b) => b.quantity - a.quantity);

    const top = [...byProduct.entries()]
      .map(([id, quantity]) => ({ product: findProduct(id), quantity }))
      .filter((r): r is { product: Product; quantity: number } => Boolean(r.product))
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 3);

    /* The order still moving, and how far along it is. */
    const inTransit = orders.find((o) => o.status !== OrderStatus.DELIVERED && o.status !== OrderStatus.CANCELLED);
    let progress = 0;
    let daysLeft: number | null = null;
    if (inTransit) {
      const placed = orderDate(inTransit);
      const eta = new Date(placed);
      eta.setDate(placed.getDate() + 5);
      const span = eta.getTime() - placed.getTime();
      progress = Math.min(1, Math.max(0.08, (now.getTime() - placed.getTime()) / span));
      daysLeft = Math.max(0, Math.ceil((eta.getTime() - now.getTime()) / 86400000));
    }

    return {
      units,
      spent,
      months,
      trend,
      categories,
      top,
      inTransit,
      progress,
      daysLeft,
      coverage: units * BURN_HOURS,
      average: orders.length ? spent / orders.length : 0,
    };
  }, [orders]);

  const maxMonth = Math.max(1, ...data.months.map((m) => m.total));

  const STAGES = [
    { label: 'Atelier', at: 0 },
    { label: 'Contrôle', at: 0.4 },
    { label: 'Transport', at: 0.7 },
    { label: 'Livrée', at: 1 },
  ];

  return (
    <>
      {/* Greeting + the one order still moving */}
      <Reveal>
        <div className="bg-stone-950 text-white rounded-[2rem] md:rounded-[3rem] p-8 sm:p-10 lg:p-14 overflow-hidden relative">
          <div className="absolute -top-32 -right-24 w-80 h-80 rounded-full bg-[#c29d59]/10 blur-3xl pointer-events-none" />

          <div className="relative grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-10 lg:gap-16 items-center">
            <div>
              <span className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.4em] text-[#c29d59] mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                {greeting(new Date().getHours())}, {managerName.split(' ')[0]}
              </span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold leading-[1.05] mb-6">
                {data.coverage > 0 ? (
                  <>
                    <Counter to={data.coverage} suffix=" h" /> d'ambiance
                    <span className="block italic font-normal text-white/50">livrées à {companyName}.</span>
                  </>
                ) : (
                  <>Bienvenue dans votre <span className="italic font-normal text-white/50">espace partenaire.</span></>
                )}
              </h2>
              <p className="text-white/50 font-light leading-relaxed max-w-md">
                Soit {data.units.toLocaleString('fr-BE')} pièces coulées avenue Louise, sur {orders.length} commandes.
              </p>
            </div>

            {data.inTransit ? (
              <div className="bg-white/[0.04] border border-white/10 rounded-[1.5rem] md:rounded-[2rem] p-7 md:p-9 backdrop-blur-sm">
                <div className="flex items-start justify-between gap-6 mb-8">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/40 mb-2">En chemin</p>
                    <p className="text-lg font-bold">{data.inTransit.id}</p>
                    <p className="text-white/40 text-xs font-light mt-1">
                      {data.inTransit.quantity} pièces · {data.inTransit.trackingNumber}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-4xl md:text-5xl font-serif font-bold text-[#c29d59] leading-none">
                      {data.daysLeft}
                    </p>
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/40 mt-2">
                      jour{(data.daysLeft ?? 0) > 1 ? 's' : ''}
                    </p>
                  </div>
                </div>

                {/* Progress rail */}
                <div className="relative h-px bg-white/15 mb-5">
                  <motion.div
                    initial={{ scaleX: reduce ? data.progress : 0 }}
                    animate={{ scaleX: data.progress }}
                    transition={{ duration: 1.4, ease: EASE, delay: 0.3 }}
                    style={{ originX: 0 }}
                    className="absolute inset-0 bg-[#c29d59]"
                  />
                  {STAGES.map((stage) => (
                    <span
                      key={stage.label}
                      style={{ left: `${stage.at * 100}%` }}
                      className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2 h-2 rounded-full transition-colors duration-700 ${
                        data.progress >= stage.at ? 'bg-[#c29d59]' : 'bg-white/25'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex justify-between">
                  {STAGES.map((stage) => (
                    <span
                      key={stage.label}
                      className={`text-[8px] font-bold uppercase tracking-[0.15em] ${
                        data.progress >= stage.at ? 'text-white' : 'text-white/30'
                      }`}
                    >
                      {stage.label}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => onOpenOrder(data.inTransit!)}
                  className="mt-8 w-full py-3.5 rounded-full border border-white/15 text-[9px] font-bold uppercase tracking-[0.2em] text-white/70 hover:bg-white hover:text-stone-950 hover:border-white transition-all"
                >
                  Suivre la commande
                </button>
              </div>
            ) : (
              <div className="bg-white/[0.04] border border-white/10 rounded-[2rem] p-9 text-center backdrop-blur-sm">
                <Truck className="w-8 h-8 text-[#c29d59] mx-auto mb-5" strokeWidth={1.5} />
                <p className="text-white/60 font-light mb-7">Aucune livraison en cours.</p>
                <button
                  onClick={onBrowse}
                  className="px-8 py-3.5 rounded-full bg-white text-stone-950 text-[9px] font-bold uppercase tracking-[0.2em] hover:bg-[#c29d59] hover:text-white transition-all"
                >
                  Composer un devis
                </button>
              </div>
            )}
          </div>
        </div>
      </Reveal>

      {/* KPIs */}
      <Stagger className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 md:gap-8" gap={0.08}>
        {[
          { label: 'Commandes', value: orders.length, suffix: '', icon: Package },
          { label: 'Unités', value: data.units, suffix: '', icon: Box },
          { label: 'Total HT', value: Math.round(data.spent), suffix: ' €', icon: CreditCard },
          { label: 'Panier moyen', value: Math.round(data.average), suffix: ' €', icon: Flame },
        ].map((stat) => (
          <StaggerItem key={stat.label}>
            <div className="h-full bg-white p-4 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl shadow-sm border border-stone-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-500">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-stone-50 flex items-center justify-center text-[#c29d59] mb-4 sm:mb-6">
                <stat.icon className="w-4 h-4" />
              </div>
              <div className="text-xl sm:text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-1 whitespace-nowrap">
                <Counter to={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-[8px] sm:text-[9px] font-bold text-stone-400 uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      {/* Spend curve + mix */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-6 md:gap-8">
        <Reveal>
          <div className="h-full bg-white rounded-[2rem] md:rounded-[3rem] p-6 sm:p-10 lg:p-14 shadow-sm border border-stone-100 flex flex-col">
            <div className="flex flex-wrap justify-between items-start gap-6 mb-10">
              <div>
                <h3 className="text-xl md:text-2xl font-serif font-bold text-stone-900">Vos approvisionnements</h3>
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-stone-300 mt-2">
                  Six derniers mois, hors taxes
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl md:text-3xl font-serif font-bold text-stone-900">
                  <Counter to={Math.round(data.months.reduce((s, m) => s + m.total, 0))} suffix=" €" />
                </p>
                <p className={`text-[9px] font-bold uppercase tracking-[0.2em] mt-2 ${data.trend >= 0 ? 'text-[#c29d59]' : 'text-stone-400'}`}>
                  {data.trend >= 0 ? '+' : ''}{data.trend}% sur le trimestre
                </p>
              </div>
            </div>

            {/* The trigger watches this row, never the bars: a bar starting at
                height 0% has an empty rect, and IntersectionObserver never
                reports it — so `whileInView` on the bar itself never fires. */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px 0px' }}
              className="flex-grow flex items-stretch gap-3 sm:gap-5 min-h-[180px]"
            >
              {data.months.map((month, index) => (
                <div key={month.key} className="flex-1 flex flex-col items-center gap-3">
                  <div className="relative flex-1 w-full flex items-end min-h-0">
                    <motion.div
                      variants={{
                        hidden: reduce ? {} : { height: '0%' },
                        visible: {
                          height: `${Math.max(3, (month.total / maxMonth) * 100)}%`,
                          transition: { duration: 0.9, delay: index * 0.08, ease: EASE },
                        },
                      }}
                      className={`group relative w-full rounded-t-lg transition-colors ${
                        month.isCurrent ? 'bg-[#c29d59]' : 'bg-stone-900/10 hover:bg-stone-900/20'
                      }`}
                    >
                      <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-stone-950 px-3 py-1.5 text-[9px] font-bold text-white opacity-0 transition-opacity group-hover:opacity-100">
                        {month.total.toFixed(0)}€ · {month.units} u.
                      </span>
                    </motion.div>
                  </div>
                  <span className={`text-[9px] font-bold uppercase tracking-widest ${month.isCurrent ? 'text-[#c29d59]' : 'text-stone-300'}`}>
                    {month.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="h-full bg-white rounded-[2rem] md:rounded-[3rem] p-6 sm:p-10 lg:p-12 shadow-sm border border-stone-100">
            <h3 className="text-xl md:text-2xl font-serif font-bold text-stone-900 mb-2">Votre signature</h3>
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-stone-300 mb-10">
              Répartition par usage
            </p>

            {data.categories.length === 0 ? (
              <p className="text-stone-400 font-light italic">Aucune donnée pour l'instant.</p>
            ) : (
              <motion.ul
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px 0px' }}
                className="space-y-7"
              >
                {data.categories.map((category, index) => (
                  <li key={category.id}>
                    <div className="flex justify-between items-baseline mb-3">
                      <span className="text-sm font-bold text-stone-900">{category.label}</span>
                      <span className="text-sm font-serif font-bold text-stone-900">
                        {category.share}
                        <span className="text-stone-400 text-xs ml-0.5">%</span>
                      </span>
                    </div>
                    <div className="h-1 bg-stone-100 rounded-full overflow-hidden">
                      <motion.div
                        variants={{
                          hidden: reduce ? {} : { width: '0%' },
                          visible: {
                            width: `${category.share}%`,
                            transition: { duration: 1, delay: 0.2 + index * 0.1, ease: EASE },
                          },
                        }}
                        className="h-full bg-[#c29d59] rounded-full"
                      />
                    </div>
                    <p className="mt-2 text-[9px] font-bold uppercase tracking-widest text-stone-300">
                      {category.quantity} unités
                    </p>
                  </li>
                ))}
              </motion.ul>
            )}
          </div>
        </Reveal>
      </div>

      {/* Logistics */}
      <Reveal>
        <div className="bg-white rounded-[2rem] md:rounded-[3rem] p-6 sm:p-10 lg:p-14 shadow-sm border border-stone-100">
          <div className="flex justify-between items-center mb-8 md:mb-10">
            <h3 className="text-xl md:text-2xl font-serif font-bold text-stone-900">Flux Logistiques</h3>
            <button onClick={onSeeAll} className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-[#c29d59] hover:text-stone-900 transition-colors">
              Voir tout
            </button>
          </div>
          <div className="space-y-4">
            {orders.slice(0, 4).map((order) => (
              <button
                key={order.id}
                onClick={() => onOpenOrder(order)}
                className="w-full text-left flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-6 p-5 md:p-6 border border-stone-50 rounded-2xl hover:bg-stone-50/50 hover:border-stone-100 transition-all"
              >
                <div className="w-10 h-10 bg-white rounded-lg border border-stone-100 flex items-center justify-center text-[#c29d59] shadow-sm shrink-0">
                  <Truck className="w-5 h-5" />
                </div>
                <div className="flex-grow grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
                  <div className="flex flex-col">
                    <span className="text-[7px] font-bold text-stone-300 uppercase tracking-widest">Réf.</span>
                    <span className="text-[10px] md:text-xs font-bold text-stone-900">{order.id}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[7px] font-bold text-stone-300 uppercase tracking-widest">Arrivée</span>
                    <span className="text-[10px] md:text-xs font-medium text-stone-600">{order.estimatedDelivery}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[7px] font-bold text-stone-300 uppercase tracking-widest">Montant</span>
                    <span className="text-[10px] md:text-xs font-serif font-bold text-stone-900">{order.total.toFixed(2)}€</span>
                  </div>
                  <div className="flex items-center">
                    <span
                      className={`px-3 py-1 rounded-full text-[7px] md:text-[8px] font-bold uppercase tracking-widest ${
                        order.status === OrderStatus.DELIVERED
                          ? 'text-green-600 bg-green-50'
                          : order.status === OrderStatus.SHIPPED
                            ? 'text-[#c29d59] bg-[#c29d59]/5'
                            : order.status === OrderStatus.IN_PROGRESS
                              ? 'text-blue-500 bg-blue-50'
                              : 'text-stone-400 bg-stone-50'
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="hidden sm:block w-4 h-4 text-stone-200 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Reorder */}
      {data.top.length > 0 && (
        <Reveal>
          <div className="bg-white rounded-[2rem] md:rounded-[3rem] p-6 sm:p-10 lg:p-14 shadow-sm border border-stone-100">
            <div className="flex justify-between items-center mb-8 md:mb-10 gap-6">
              <div>
                <h3 className="text-xl md:text-2xl font-serif font-bold text-stone-900">Réassort rapide</h3>
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-stone-300 mt-2">
                  Vos références les plus commandées
                </p>
              </div>
              <button
                onClick={onBrowse}
                className="shrink-0 text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-[#c29d59] hover:text-stone-900 transition-colors"
              >
                Le catalogue
              </button>
            </div>

            <Stagger className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
              {data.top.map(({ product, quantity }) => (
                <StaggerItem key={product.id}>
                  <div className="group">
                    <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-stone-100 mb-5">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                      />
                    </div>
                    <h4 className="text-sm font-serif font-bold text-stone-900 mb-1">{product.name}</h4>
                    <p className="text-[9px] font-bold uppercase tracking-widest text-stone-400 mb-5">
                      {quantity} unités commandées · {product.basePrice.toFixed(2)}€
                    </p>
                    <button
                      onClick={() => onReorder(product)}
                      className={`w-full py-3 rounded-full text-[9px] font-bold uppercase tracking-[0.2em] transition-all border ${
                        reordered === product.id
                          ? 'bg-[#c29d59] border-[#c29d59] text-white'
                          : 'border-stone-200 text-stone-600 hover:border-stone-900 hover:text-stone-900'
                      }`}
                    >
                      {reordered === product.id ? 'Ajouté au devis' : 'Ajouter au devis'}
                    </button>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Reveal>
      )}
    </>
  );
};

export default DashboardOverview;
