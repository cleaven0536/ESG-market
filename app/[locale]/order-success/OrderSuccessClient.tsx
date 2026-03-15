"use client";

import Link from "next/link";

export function OrderSuccessClient({
  locale,
  dict,
}: {
  locale: string;
  dict: Record<string, string>;
}) {
  return (
    <div className="flex gap-4 justify-center flex-wrap">
      <Link
        href={`/${locale}`}
        className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
      >
        {dict.backHome}
      </Link>
      <Link
        href={`/${locale}/account`}
        className="px-6 py-3 border border-gray-300 text-emerald-700 rounded-lg hover:bg-gray-50"
      >
        {dict.viewOrders}
      </Link>
    </div>
  );
}
