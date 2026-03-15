import { type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";
import { CheckoutClient } from "./CheckoutClient";

export default async function CheckoutPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const dict = await getDictionary((locale as Locale) || "zh");
  const checkoutDict = dict.checkout as Record<string, string>;
  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-semibold text-emerald-900 mb-6">{checkoutDict.title}</h1>
      <CheckoutClient locale={locale as Locale} dict={checkoutDict} />
    </div>
  );
}
