
export enum OrderStatus {
  IN_PROGRESS = 'En cours',
  SHIPPED = 'Expédiée',
  DELIVERED = 'Livrée',
  CANCELLED = 'Annulée'
}

export interface Company {
  id: string;
  name: string;
  managerName: string;
  address: string;
  email: string;
  phone: string;
  vatNumber: string;
}

export interface User {
  id: string;
  email: string;
  company: Company;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  fullDescription: string;
  category: 'Hotel' | 'Event' | 'Office' | 'Gift';
  image: string;
  basePrice: number;
  specs: {
    burnTime: string;
    weight: string;
    waxType: string;
    notes: string[];
  };
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  /** Display date, e.g. "12 oct. 2025". */
  date: string;
  /** ISO timestamp. Charts need a real date, not the formatted one. */
  placedAt?: string;
  total: number;
  quantity: number;
  status: OrderStatus;
  estimatedDelivery: string;
  items: CartItem[];
  trackingNumber?: string;
}
