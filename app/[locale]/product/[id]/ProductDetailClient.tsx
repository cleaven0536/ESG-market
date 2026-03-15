"use client";

import { useState, useEffect } from "react";
import type { Product } from "@/lib/products";
import { getCart, setCart } from "@/lib/cart";
import { addFavorite, removeFavorite, isFavorite } from "@/lib/favorites";

export function ProductDetailClient({
  product,
  dict,
}: {
  product: Product;
  locale: string;
  dict: Record<string, string>;
}) {
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState(product.size[0] || "");
  const [added, setAdded] = useState(false);
  const [favorited, setFavorited] = useState(false);

  useEffect(() => {
    setFavorited(isFavorite(product.id));
  }, [product.id]);

  const addToCart = () => {
    const items = getCart();
    const existing = items.find((i) => i.productId === product.id && i.size === size);
    if (existing) {
      existing.quantity += quantity;
    } else {
      items.push({ productId: product.id, quantity, size: size || undefined });
    }
    setCart(items);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const toggleFavorite = () => {
    if (favorited) {
      removeFavorite(product.id);
      setFavorited(false);
    } else {
      addFavorite(product.id);
      setFavorited(true);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block font-medium text-emerald-800 mb-1">{dict.size}</label>
        <select
          value={size}
          onChange={(e) => setSize(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 text-emerald-900"
        >
          {product.size.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block font-medium text-emerald-800 mb-1">{dict.quantity}</label>
        <input
          type="number"
          min={1}
          value={quantity}
          onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))}
          className="border border-gray-300 rounded px-3 py-2 w-24 text-emerald-900"
        />
      </div>
      <div className="flex gap-3">
        <button
          onClick={addToCart}
          className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-medium"
        >
          {added ? "✓ 已加入" : dict.addToCart}
        </button>
        <button
          onClick={toggleFavorite}
          className="px-6 py-3 border border-gray-300 text-emerald-700 rounded-lg hover:bg-gray-50"
        >
          {dict.addToFavorites}
        </button>
      </div>
    </div>
  );
}
