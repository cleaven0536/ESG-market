import { type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";
import { OrderSuccessClient } from "./OrderSuccessClient";

export default async function OrderSuccessPage({
  params,
  searchParams,
}: {
  params: { locale: string };
  searchParams: { orderId?: string };
}) {
  const { locale } = params;
  const { orderId } = searchParams;
  const dict = await getDictionary((locale as Locale) || "zh");
  const successDict = dict.orderSuccess as Record<string, string>;
  return (
    <div className="max-w-xl mx-auto px-6 py-16 text-center">
      <h1 className="text-2xl font-semibold text-emerald-900 mb-4">{successDict.title}</h1>
      <p className="text-emerald-800 mb-2">{successDict.message}</p>
      {orderId && (
        <p className="text-emerald-700 font-medium mb-6">
          {successDict.orderNumber}: {orderId}
        </p>
      )}
      <OrderSuccessClient locale={locale as Locale} dict={successDict} />
    </div>
  );
}
