"use client";

import { useMemo, useState } from "react";
import { ProductGrid } from "@/components/product/ProductGrid";
import type { Product } from "@/lib/products";

type SortKey = "recommended" | "priceAsc" | "priceDesc";

const priceRanges = [
  { key: "", labelZh: "全部", labelEn: "All" },
  { key: "0-0", labelZh: "免费", labelEn: "Free" },
  { key: "1-10000", labelZh: "0-1万元", labelEn: "0-10k" },
  { key: "10001-30000", labelZh: "1万-3万元", labelEn: "10k-30k" },
  { key: "30001-9999999", labelZh: "3万元以上", labelEn: "30k+" },
];

export function CategoryClient({
  locale,
  dict,
  initialProducts,
  categories,
}: {
  locale: string;
  dict: Record<string, string>;
  initialProducts: Product[];
  categories: { key: string; labelZh: string; labelEn: string }[];
}) {
  const [sort, setSort] = useState<SortKey>("recommended");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [priceFilter, setPriceFilter] = useState("");
  const [sizeFilter, setSizeFilter] = useState("");
  const [keyword, setKeyword] = useState("");
  const [openCategory, setOpenCategory] = useState(true);
  const [openPrice, setOpenPrice] = useState(true);
  const [openSize, setOpenSize] = useState(true);

  const filteredAndSorted = useMemo(() => {
    let list = [...initialProducts];
    if (keyword.trim()) {
      const k = keyword.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(k) ||
          p.nameEn.toLowerCase().includes(k) ||
          p.tags.some((t) => t.toLowerCase().includes(k))
      );
    }
    if (categoryFilter) {
      list = list.filter((p) => p.category === categoryFilter);
    }
    if (priceFilter) {
      const [min, max] = priceFilter.split("-").map(Number);
      list = list.filter((p) => p.price >= min && p.price <= max);
    }
    if (sizeFilter) {
      list = list.filter((p) => p.size.includes(sizeFilter));
    }
    if (sort === "priceAsc") list.sort((a, b) => a.price - b.price);
    else if (sort === "priceDesc") list.sort((a, b) => b.price - a.price);
    return list;
  }, [initialProducts, keyword, categoryFilter, priceFilter, sizeFilter, sort]);

  const allSizes = useMemo(() => {
    const set = new Set<string>();
    initialProducts.forEach((p) => p.size.forEach((s) => set.add(s)));
    return Array.from(set);
  }, [initialProducts]);

  const isZh = locale === "zh";

  return (
    <div className="flex gap-8">
      <aside className="w-full max-w-xs md:w-64 rounded-lg p-4 space-y-6">
        <div>
          <h2 className="text-sm font-semibold text-emerald-900 mb-2">
            {isZh ? "浏览方式" : "Browse"}
          </h2>
          <input
            type="text"
            placeholder={dict.searchPlaceholder}
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-1.5 text-emerald-900 bg-white"
          />
        </div>
        <div className="h-px bg-gray-200" />
        <div>
          <h2 className="text-sm font-semibold text-emerald-900 mb-2">
            {isZh ? "筛选方式" : "Filter"}
          </h2>
          <div className="space-y-4 text-sm">
            <div>
              <button
                type="button"
                className="flex w-full items-center justify-between py-1 text-left"
                onClick={() => setOpenCategory((v) => !v)}
              >
                <span className="text-emerald-800">
                  {dict.filterCategory}
                </span>
                <span className="text-gray-500 text-lg leading-none">
                  {openCategory ? "−" : "+"}
                </span>
              </button>
              {openCategory && (
                <div className="mt-1 space-y-1">
                  <button
                    type="button"
                    onClick={() => setCategoryFilter("")}
                    className={`flex w-full items-center justify-between rounded px-2 py-1 ${
                      categoryFilter === ""
                        ? "bg-gray-100 text-emerald-900"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <span>{isZh ? "全部产品线" : "All types"}</span>
                  </button>
                  {categories.map((c) => {
                    const selected = categoryFilter === c.key;
                    return (
                      <button
                        key={c.key}
                        type="button"
                        onClick={() => setCategoryFilter(c.key)}
                        className={`flex w-full items-center justify-between rounded px-2 py-1 ${
                          selected
                            ? "bg-gray-100 text-emerald-900"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <span>{isZh ? c.labelZh : c.labelEn}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
            <div>
              <button
                type="button"
                className="flex w-full items-center justify-between py-1 text-left"
                onClick={() => setOpenPrice((v) => !v)}
              >
                <span className="text-emerald-800">{dict.filterPrice}</span>
                <span className="text-gray-500 text-lg leading-none">
                  {openPrice ? "−" : "+"}
                </span>
              </button>
              {openPrice && (
                <div className="mt-1 space-y-1">
                  {priceRanges.map((r) => {
                    const selected = priceFilter === r.key;
                    return (
                      <button
                        key={r.key || "all"}
                        type="button"
                        onClick={() =>
                          setPriceFilter(
                            priceFilter === r.key ? "" : (r.key as string)
                          )
                        }
                        className={`flex w-full items-center justify-between rounded px-2 py-1 ${
                          selected
                            ? "bg-gray-100 text-emerald-900"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <span>{isZh ? r.labelZh : r.labelEn}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
            <div>
              <button
                type="button"
                className="flex w-full items-center justify-between py-1 text-left"
                onClick={() => setOpenSize((v) => !v)}
              >
                <span className="text-emerald-800">{dict.filterSize}</span>
                <span className="text-gray-500 text-lg leading-none">
                  {openSize ? "−" : "+"}
                </span>
              </button>
              {openSize && (
                <div className="mt-1 space-y-1">
                  <button
                    type="button"
                    onClick={() => setSizeFilter("")}
                    className={`flex w-full items-center justify-between rounded px-2 py-1 ${
                      sizeFilter === ""
                        ? "bg-gray-100 text-emerald-900"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <span>{isZh ? "全部" : "All"}</span>
                  </button>
                  {allSizes.map((s) => {
                    const selected = sizeFilter === s;
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSizeFilter(s)}
                        className={`flex w-full items-center justify-between rounded px-2 py-1 ${
                          selected
                            ? "bg-gray-100 text-emerald-900"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <span>{s}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>
      <section className="flex-1">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-semibold text-emerald-900">
            {dict.title}
          </h1>
          <label className="flex items-center gap-2 text-sm">
            <span className="text-emerald-800">{dict.sort}</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="border border-gray-300 rounded px-3 py-1.5 text-emerald-900 bg-white"
            >
              <option value="recommended">{dict.sortRecommended}</option>
              <option value="priceAsc">{dict.sortPriceAsc}</option>
              <option value="priceDesc">{dict.sortPriceDesc}</option>
            </select>
          </label>
        </div>
        {filteredAndSorted.length === 0 ? (
          <p className="text-emerald-700 py-8">{dict.noResults}</p>
        ) : (
          <ProductGrid
            products={filteredAndSorted}
            locale={locale}
            dict={dict}
            showAddToCart
          />
        )}
      </section>
    </div>
  );
}
