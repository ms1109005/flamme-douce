import { CartItem, Order, OrderStatus } from '../types';
import { PRODUCTS } from './products';

/**
 * A plausible purchasing history for the demo partner.
 *
 * It is generated relative to today rather than hard-coded, so the dashboard
 * never shows a history that has quietly gone stale, and so the six-month
 * chart always has something to draw. Deterministic: a given day always
 * produces the same history.
 */

const formatDate = (date: Date) =>
  date.toLocaleDateString('fr-BE', { day: '2-digit', month: 'short', year: 'numeric' });

/** Small deterministic PRNG, seeded by the day. */
function makeRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

const line = (id: string, quantity: number): CartItem => {
  const product = PRODUCTS.find((p) => p.id === id) ?? PRODUCTS[0];
  return { ...product, quantity };
};

/** Which references this hotel buys, and roughly how much of each. */
const BASKETS: { id: string; min: number; max: number }[][] = [
  [{ id: '1', min: 12, max: 24 }, { id: '3', min: 6, max: 12 }],
  [{ id: '2', min: 12, max: 30 }, { id: '5', min: 6, max: 12 }],
  [{ id: '1', min: 18, max: 36 }],
  [{ id: '3', min: 12, max: 24 }, { id: '4', min: 6, max: 12 }],
  [{ id: '2', min: 24, max: 42 }, { id: '1', min: 6, max: 18 }],
];

export function buildDemoOrders(anchor: Date = new Date()): Order[] {
  const random = makeRandom(
    anchor.getFullYear() * 10000 + anchor.getMonth() * 100 + anchor.getDate(),
  );
  const orders: Order[] = [];

  /* One order per month for the last eight months, newest first. */
  for (let monthsAgo = 0; monthsAgo < 8; monthsAgo++) {
    const placed = new Date(anchor);
    placed.setMonth(anchor.getMonth() - monthsAgo);
    placed.setDate(3 + Math.floor(random() * 22));

    /* The current month is only part-way through: skip it half the time so
       the chart does not always end on an artificially full bar. */
    if (monthsAgo === 0 && random() < 0.5) continue;

    const basket = BASKETS[Math.floor(random() * BASKETS.length)];
    const items = basket.map(({ id, min, max }) =>
      line(id, min + Math.floor(random() * (max - min + 1))),
    );

    const quantity = items.reduce((sum, item) => sum + item.quantity, 0);
    const total = items.reduce((sum, item) => sum + item.basePrice * item.quantity, 0);

    const delivery = new Date(placed);
    delivery.setDate(placed.getDate() + 5);

    /* Only the newest orders can still be moving. */
    let status = OrderStatus.DELIVERED;
    if (monthsAgo === 0) status = OrderStatus.IN_PROGRESS;
    else if (monthsAgo === 1) status = OrderStatus.SHIPPED;

    orders.push({
      id: `FD-${placed.getFullYear()}-${4000 + Math.floor(random() * 5000)}`,
      date: formatDate(placed),
      placedAt: placed.toISOString(),
      total: Math.round(total * 100) / 100,
      quantity,
      status,
      estimatedDelivery: formatDate(delivery),
      items,
      trackingNumber: `BE-TRK-${100000 + Math.floor(random() * 899999)}`,
    });
  }

  return orders;
}
