"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getCart } from "@/lib/cart";
import { getProductById } from "@/lib/products";
import { saveOrder, generateOrderId, type Order } from "@/lib/orders";
import { clearCart } from "@/lib/cart";

export function CheckoutClient({
  locale,
  dict,
}: {
  locale: string;
  dict: Record<string, string>;
}) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [cartItems, setCartItems] = useState<ReturnType<typeof getCart>>([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const items = getCart();
    setCartItems(items);
    let t = 0;
    items.forEach((item) => {
      const p = getProductById(item.productId);
      if (p) t += p.price * item.quantity;
    });
    setTotal(t);
    setMounted(true);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const items = getCart();
    const orderItems = items
      .map((item) => {
        const p = getProductById(item.productId);
        if (!p) return null;
        return {
          productId: p.id,
          quantity: item.quantity,
          size: item.size,
          price: p.price,
          name: locale === "zh" ? p.name : p.nameEn,
        };
      })
      .filter(Boolean) as Order["items"];
    const orderTotal = orderItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const order: Order = {
      id: generateOrderId(),
      createdAt: new Date().toISOString(),
      items: orderItems,
      total: orderTotal,
      shippingName: name,
      shippingPhone: phone,
      shippingAddress: address,
    };
    saveOrder(order);
    clearCart();
    router.push(`/${locale}/order-success?orderId=${order.id}`);
  };

  if (!mounted) return null;
  if (cartItems.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-emerald-700 mb-4">{dict.emptyMessage}</p>
        <Link href={`/${locale}/category`} className="text-emerald-600 hover:underline">
          {dict.backToCart}
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block font-medium text-emerald-800 mb-1">{dict.name}</label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={dict.name}
          className="w-full border border-gray-300 rounded px-3 py-2 text-emerald-900"
        />
      </div>
      <div>
        <label className="block font-medium text-emerald-800 mb-1">{dict.phone}</label>
        <input
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder={dict.phone}
          className="w-full border border-gray-300 rounded px-3 py-2 text-emerald-900"
        />
      </div>
      <div>
        <label className="block font-medium text-emerald-800 mb-1">{dict.address}</label>
        <textarea
          required
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder={dict.address}
          rows={3}
          className="w-full border border-gray-300 rounded px-3 py-2 text-emerald-900"
        />
      </div>
      <p className="font-semibold text-emerald-900 pt-2">
        {dict.total || "合计"}: ¥{total}
      </p>
      <div className="flex gap-3 pt-4">
        <Link
          href={`/${locale}/cart`}
          className="px-4 py-2 border border-gray-300 text-emerald-700 rounded-lg hover:bg-gray-50"
        >
          {dict.backToCart}
        </Link>
        <button
          type="submit"
          className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
        >
          {dict.submit}
        </button>
      </div>
    </form>
  );
}
