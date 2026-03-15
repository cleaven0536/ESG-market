"use client";

import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/products";
import { getPlaceholderImage } from "@/lib/products";

export function ProductCard({
  product,
  locale,
  dict,
  showAddToCart,
}: {
  product: Product;
  locale: string;
  dict: Record<string, string>;
  showAddToCart?: boolean;
}) {
  const name = locale === "zh" ? product.name : product.nameEn;
  const imgSrc = product.imageUrl || getPlaceholderImage(product);
  const isRevenueShare = product.price === 0 && product.tags.some((t) => t.includes("5%"));
  const priceLabel = isRevenueShare ? "5% 净利润分成" : `¥${product.price}`;

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden bg-white hover:shadow-sm transition-shadow">
      <Link href={`/${locale}/product/${product.id}`} className="block">
        <div className="aspect-square relative bg-emerald-50">
          <Image
            src={imgSrc}
            alt={name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 300px"
            unoptimized={imgSrc.startsWith("https://placehold.co")}
          />
        </div>
        <div className="p-4">
          <h3 className="font-medium text-emerald-900 line-clamp-2">{name}</h3>
          <p className="text-emerald-700 font-semibold mt-1">{priceLabel}</p>
        </div>
      </Link>
      {showAddToCart && (
        <div className="px-4 pb-4">
          <Link
            href={`/${locale}/product/${product.id}`}
            className="block w-full text-center py-2 text-sm bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
          >
            {dict.addToCart}
          </Link>
        </div>
      )}
    </div>
  );
}
