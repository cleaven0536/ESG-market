import Link from "next/link";

type Dict = Record<string, string | Record<string, string>>;

export function Footer({ locale, dict }: { locale: string; dict: Dict }) {
  const footer = dict.footer as Record<string, string>;
  return (
    <footer className="bg-emerald-900 text-emerald-50 py-12 px-6 mt-16">
      <div className="max-w-6xl mx-auto flex flex-wrap gap-8 justify-between">
        <div>
          <p className="font-semibold text-lg mb-2">{dict.brand as string}</p>
        </div>
        <div className="flex gap-6">
          <Link href={`/${locale}/about`} className="hover:underline">
            {footer.shopGuide}
          </Link>
          <Link href={`/${locale}/contact`} className="hover:underline">
            {footer.returns}
          </Link>
          <Link href={`/${locale}/contact`} className="hover:underline">
            {footer.warranty}
          </Link>
        </div>
      </div>
    </footer>
  );
}
