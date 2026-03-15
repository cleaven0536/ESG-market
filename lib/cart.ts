const CART_KEY = "esg-cart";

/** Reserved for future: plan, gift, serviceTime, afterSale */
export interface CartItemServices {
  plan?: string;
  gift?: string;
  serviceTime?: string;
  afterSale?: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
  size?: string;
  services?: CartItemServices;
}

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function setCart(items: CartItem[]): void {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}

export function addToCart(productId: string, quantity: number, size?: string): void {
  const items = getCart();
  const existing = items.find((i) => i.productId === productId && i.size === size);
  if (existing) {
    existing.quantity += quantity;
  } else {
    items.push({ productId, quantity, size });
  }
  setCart(items);
}

export function updateCartItem(index: number, quantity: number): void {
  const items = getCart();
  if (index >= 0 && index < items.length) {
    if (quantity <= 0) {
      items.splice(index, 1);
    } else {
      items[index].quantity = quantity;
    }
    setCart(items);
  }
}

export function removeCartItem(index: number): void {
  const items = getCart();
  if (index >= 0 && index < items.length) {
    items.splice(index, 1);
    setCart(items);
  }
}

/** Remove multiple items by indices (order-independent; removes from high to low index). */
export function removeCartItems(indices: number[]): void {
  const sorted = [...new Set(indices)].sort((a, b) => b - a);
  const items = getCart();
  sorted.forEach((i) => {
    if (i >= 0 && i < items.length) items.splice(i, 1);
  });
  setCart(items);
}

export function clearCart(): void {
  setCart([]);
}
