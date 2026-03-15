import { ProductCard } from "./ProductCard";
import type { Product } from "@/lib/products";

export function ProductGrid({
  products,
  locale,
  dict,
  showAddToCart,
}: {
  products: Product[];
  locale: string;
  dict: Record<string, string>;
  showAddToCart?: boolean;
}) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          locale={locale}
          dict={dict}
          showAddToCart={showAddToCart}
        />
      ))}
    </div>
  );
}
