import { type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";
import Link from "next/link";
import { ProductGrid } from "@/components/product/ProductGrid";
import { products } from "@/lib/products";

export default async function HomePage({
  params,
}: {
  params: { locale: string };
}) {
  const { locale } = params;
  const dict = await getDictionary((locale as Locale) || "zh");
  const t = dict.home as Record<string, string>;
  const categoryDict = dict.category as Record<string, string>;
  const featured = products.slice(0, 6);

  return (
    <div>
      <section className="bg-emerald-50 py-20 px-6 text-center">
        <h1 className="text-4xl font-semibold text-emerald-900 mb-3">{t.heroTitle}</h1>
        <p className="text-xl text-emerald-700 mb-4">{t.heroSubtitle}</p>
        <p className="text-emerald-800 max-w-2xl mx-auto">{t.heroDesc}</p>
      </section>

      <section className="py-14 px-6 max-w-6xl mx-auto">
        <h2 className="text-2xl font-semibold text-emerald-900 mb-6">{t.featuredTitle}</h2>
        <ProductGrid
          products={featured}
          locale={locale}
          dict={categoryDict}
          showAddToCart
        />
        <div className="text-center mt-8">
          <Link
            href={`/${locale}/category`}
            className="inline-block px-8 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-medium"
          >
            {t.featuredCta}
          </Link>
        </div>
      </section>

      <section className="bg-emerald-50/50 py-14 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-semibold text-emerald-900 mb-4">{t.brandTitle}</h2>
          <p className="text-emerald-800 leading-relaxed">{t.brandDesc}</p>
        </div>
      </section>

      <section className="py-14 px-6 max-w-4xl mx-auto text-center">
        <h2 className="text-2xl font-semibold text-emerald-900 mb-2">{t.impactTitle}</h2>
        <p className="text-emerald-700 mb-8">{t.impactStats}</p>
        <Link
          href={`/${locale}/category`}
          className="inline-block px-8 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-medium"
        >
          {t.ctaButton}
        </Link>
      </section>
    </div>
  );
}
