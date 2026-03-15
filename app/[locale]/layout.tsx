import "../globals.css";
import { locales, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const { locale } = params;
  const dict = await getDictionary((locale as Locale) || "zh");
  return (
    <>
      <Header locale={locale as Locale} dict={dict} />
      <main className="min-h-screen">{children}</main>
      <Footer locale={locale as Locale} dict={dict} />
    </>
  );
}
