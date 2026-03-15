import { notFound } from "next/navigation";
import Image from "next/image";
import { type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";
import { getProductById, getPlaceholderImage } from "@/lib/products";
import { ProductDetailClient } from "./ProductDetailClient";

export default async function ProductPage({
  params,
}: {
  params: { locale: string; id: string };
}) {
  const { locale, id } = params;
  const product = getProductById(id);
  if (!product) notFound();
  const dict = await getDictionary((locale as Locale) || "zh");
  const productDict = dict.product as Record<string, string>;
  const categories = [
    { key: "bag", labelZh: "包袋", labelEn: "Bags" },
    { key: "stationery", labelZh: "文具", labelEn: "Stationery" },
    { key: "appliance", labelZh: "电器", labelEn: "Appliances" },
    { key: "apparel", labelZh: "服饰", labelEn: "Apparel" },
    { key: "cup", labelZh: "杯具", labelEn: "Cups" },
    { key: "other", labelZh: "其他", labelEn: "Others" },
  ];
  const categoryLabel = categories.find((c) => c.key === product.category);
  const categoryName = locale === "zh" ? categoryLabel?.labelZh : categoryLabel?.labelEn;
  const imgSrc = product.imageUrl || getPlaceholderImage(product);

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="aspect-square relative rounded-lg overflow-hidden bg-emerald-50">
          <Image
            src={imgSrc}
            alt={locale === "zh" ? product.name : product.nameEn}
            fill
            className="object-cover"
            unoptimized={imgSrc.startsWith("https://placehold.co")}
          />
        </div>
        <div>
          <h1 className="text-2xl font-semibold text-emerald-900 mb-2">
            {locale === "zh" ? product.name : product.nameEn}
          </h1>
          <p className="text-xl text-emerald-700 font-semibold mb-4">¥{product.price}</p>
          <p className="text-emerald-800 mb-1">
            <span className="font-medium">{productDict.category}:</span> {categoryName}
          </p>
          <p className="text-emerald-800 mb-2">
            <span className="font-medium">{productDict.tags}:</span> {product.tags.join(", ")}
          </p>
          <ProductDetailClient
            product={product}
            locale={locale as Locale}
            dict={productDict}
          />
        </div>
      </div>
    </div>
  );
}
