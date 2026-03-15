import { type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";
import { LoginClient } from "./LoginClient";

export default async function LoginPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const dict = await getDictionary((locale as Locale) || "zh");
  const loginDict = dict.login as Record<string, string>;
  return (
    <div className="max-w-md mx-auto px-6 py-12">
      <h1 className="text-2xl font-semibold text-emerald-900 mb-6">{loginDict.title}</h1>
      <LoginClient locale={locale as Locale} dict={loginDict} />
    </div>
  );
}
