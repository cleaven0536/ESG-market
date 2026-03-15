import { type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";
import { CartClient } from "./CartClient";

export default async function CartPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const dict = await getDictionary((locale as Locale) || "zh");
  const cartDict = dict.cart as Record<string, string>;
  return (
    <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 py-6">
      <h1 className="text-2xl font-semibold text-emerald-900 mb-4">{cartDict.title}</h1>
      <CartClient locale={locale as Locale} dict={cartDict} />
    </div>
  );
}
