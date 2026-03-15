import { type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";
import { FavoritesClient } from "./FavoritesClient";

export default async function FavoritesPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const dict = await getDictionary((locale as Locale) || "zh");
  const favDict = dict.favorites as Record<string, string>;
  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-semibold text-emerald-900 mb-6">{favDict.title}</h1>
      <FavoritesClient locale={locale as Locale} dict={favDict} />
    </div>
  );
}
