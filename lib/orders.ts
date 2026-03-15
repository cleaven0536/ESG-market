const ORDERS_KEY = "esg-orders";

export interface OrderItem {
  productId: string;
  quantity: number;
  size?: string;
  price: number;
  name: string;
}

export interface Order {
  id: string;
  createdAt: string;
  items: OrderItem[];
  total: number;
  shippingName: string;
  shippingPhone: string;
  shippingAddress: string;
}

export function getOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveOrder(order: Order): void {
  const orders = getOrders();
  orders.unshift(order);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

export function generateOrderId(): string {
  return "ESG" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 6);
}
