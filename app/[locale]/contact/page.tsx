import { type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";

export default async function ContactPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const dict = await getDictionary((locale as Locale) || "zh");
  const contact = dict.contact as Record<string, string>;
  const isZh = locale === "zh";
  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-semibold text-emerald-900 mb-6">{contact.title}</h1>
      <div className="space-y-4 text-emerald-800">
        <p><span className="font-medium">{contact.email}:</span> contact@esg-mall.example.com</p>
        <p><span className="font-medium">{contact.phone}:</span> +86 400-000-0000</p>
        <p><span className="font-medium">{contact.address}:</span> {isZh ? "北京市朝阳区示例大厦 1 层" : "Sample Building, Chaoyang, Beijing"}</p>
        <p className="pt-4 text-emerald-700">{contact.placeholder}</p>
      </div>
    </div>
  );
}
