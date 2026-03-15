"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getFavorites } from "@/lib/favorites";
import { getProductById, getPlaceholderImage } from "@/lib/products";
import Image from "next/image";

export function FavoritesClient({
  locale,
  dict,
}: {
  locale: string;
  dict: Record<string, string>;
}) {
  const [favIds, setFavIds] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setFavIds(getFavorites());
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const favProducts = favIds
    .map((id) => getProductById(id))
    .filter(Boolean) as NonNullable<ReturnType<typeof getProductById>>[];

  if (favProducts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-emerald-700 mb-4">{dict.empty}</p>
        <Link
          href={`/${locale}/category`}
          className="inline-block px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
        >
          {dict.goShopping}
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
      {favProducts.map((product) => {
        const name = locale === "zh" ? product.name : product.nameEn;
        const imgSrc = product.imageUrl || getPlaceholderImage(product);
        return (
          <div key={product.id} className="border border-gray-200 rounded-lg overflow-hidden bg-white">
            <Link href={`/${locale}/product/${product.id}`}>
              <div className="aspect-square relative bg-emerald-50">
                <Image
                  src={imgSrc}
                  alt={name}
                  fill
                  className="object-cover"
                  sizes="300px"
                  unoptimized={imgSrc.startsWith("https://placehold.co")}
                />
              </div>
              <div className="p-4">
                <h3 className="font-medium text-emerald-900 line-clamp-2">{name}</h3>
                <p className="text-emerald-700 font-semibold mt-1">¥{product.price}</p>
              </div>
            </Link>
          </div>
        );
      })}
    </div>
  );
}
