import { type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";

export default async function AboutPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const dict = await getDictionary((locale as Locale) || "zh");
  const about = dict.about as Record<string, string>;
  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-semibold text-emerald-900 mb-6">{about.title}</h1>
      <p className="text-emerald-800 leading-relaxed whitespace-pre-line">{about.content}</p>
    </div>
  );
}
