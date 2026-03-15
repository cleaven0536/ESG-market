"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Dict = Record<string, string | Record<string, string>>;

export function Header({ locale, dict }: { locale: string; dict: Dict }) {
  const pathname = usePathname();
  const nav = dict.nav as Record<string, string>;
  const otherLocale = locale === "zh" ? "en" : "zh";
  const pathWithoutLocale = pathname ? pathname.replace(/^\/zh|\/en/, "") || "" : "";
  const switchPath = `/${otherLocale}${pathWithoutLocale || ""}`;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href={`/${locale}`} className="text-xl font-semibold text-emerald-800">
          {dict.brand as string}
        </Link>
        <nav className="flex items-center gap-6">
          <Link
            href={`/${locale}`}
            className="text-emerald-800 hover:text-emerald-600 hover:underline"
          >
            {nav.home}
          </Link>
          <Link
            href={`/${locale}/category`}
            className="text-emerald-800 hover:text-emerald-600 hover:underline"
          >
            {nav.allProducts}
          </Link>
          <Link
            href={`/${locale}/about`}
            className="text-emerald-800 hover:text-emerald-600 hover:underline"
          >
            {nav.about}
          </Link>
          <Link
            href={`/${locale}/contact`}
            className="text-emerald-800 hover:text-emerald-600 hover:underline"
          >
            {nav.contact}
          </Link>
          <Link
            href={`/${locale}/cart`}
            className="text-emerald-800 hover:text-emerald-600 hover:underline"
          >
            {nav.cart}
          </Link>
          <Link
            href={`/${locale}/account/favorites`}
            className="text-emerald-800 hover:text-emerald-600 hover:underline"
          >
            {nav.favorites}
          </Link>
          <Link
            href={switchPath}
            className="text-sm text-emerald-600 hover:underline"
          >
            {locale === "zh" ? "EN" : "中文"}
          </Link>
          <Link
            href={`/${locale}/account`}
            className="text-emerald-800 hover:text-emerald-600 hover:underline"
          >
            {nav.account}
          </Link>
          <Link
            href={`/${locale}/login`}
            className="text-emerald-800 hover:text-emerald-600 hover:underline"
          >
            {nav.login}
          </Link>
        </nav>
      </div>
    </header>
  );
}
