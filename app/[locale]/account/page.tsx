import { type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";
import { AccountClient } from "./AccountClient";

export default async function AccountPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const dict = await getDictionary((locale as Locale) || "zh");
  const accountDict = dict.account as Record<string, string>;
  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-semibold text-emerald-900 mb-6">{accountDict.title}</h1>
      <AccountClient locale={locale as Locale} dict={accountDict} />
    </div>
  );
}
