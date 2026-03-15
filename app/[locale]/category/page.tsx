import { type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";
import { CategoryClient } from "./CategoryClient";
import { products, getCategories } from "@/lib/products";

export default async function CategoryPage({
  params,
}: {
  params: { locale: string };
}) {
  const { locale } = params;
  const dict = await getDictionary((locale as Locale) || "zh");
  const categories = getCategories();
  const categoryDict = dict.category as Record<string, string>;
  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <CategoryClient
        locale={locale as Locale}
        dict={categoryDict}
        initialProducts={products}
        categories={categories}
      />
    </div>
  );
}
