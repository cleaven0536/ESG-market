export const locales = ["zh", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "zh";

export async function getDictionary(locale: Locale): Promise<Record<string, string | Record<string, string>>> {
  const dict = await import(`@/messages/${locale}.json`);
  return dict.default;
}
