"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  getCart,
  updateCartItem,
  removeCartItem,
  removeCartItems,
  type CartItem,
} from "@/lib/cart";
import { addFavorite } from "@/lib/favorites";
import {
  getProductById,
  getPlaceholderImage,
  getCategories,
} from "@/lib/products";

type TabType = "all" | "discount";
type StatusFilter = "all" | "inStock" | "outOfStock";

export function CartClient({
  locale,
  dict,
}: {
  locale: string;
  dict: Record<string, string>;
}) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [mounted, setMounted] = useState(false);
  const [tab, setTab] = useState<TabType>("all");
  const [selectedIndices, setSelectedIndices] = useState<Set<number>>(new Set());
  const [categoryFilter, setCategoryFilter] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [modal, setModal] = useState<"moveToFavorites" | "remove" | null>(null);

  useEffect(() => {
    setItems(getCart());
    setMounted(true);
  }, []);

  const refresh = () => setItems(getCart());

  const categories = useMemo(() => getCategories(), []);

  const rows = useMemo(() => {
    return items
      .map((item, index) => {
        const product = getProductById(item.productId);
        return product ? { item, product, index } : null;
      })
      .filter(Boolean) as {
      item: CartItem;
      product: NonNullable<ReturnType<typeof getProductById>>;
      index: number;
    }[];
  }, [items]);

  const filteredRows = useMemo(() => {
    return rows.filter(({ product }) => {
      if (categoryFilter && product.category !== categoryFilter) return false;
      if (statusFilter === "outOfStock") return false;
      if (statusFilter === "inStock") return true;
      if (searchQuery.trim()) {
        const name = locale === "zh" ? product.name : product.nameEn;
        if (!name.toLowerCase().includes(searchQuery.trim().toLowerCase()))
          return false;
      }
      return true;
    });
  }, [rows, categoryFilter, statusFilter, searchQuery, locale]);

  const selectedCount = useMemo(
    () => filteredRows.filter((r) => selectedIndices.has(r.index)).length,
    [filteredRows, selectedIndices]
  );
  const selectedTotal = useMemo(() => {
    return filteredRows
      .filter((r) => selectedIndices.has(r.index))
      .reduce((sum, { item, product }) => sum + item.quantity * product.price, 0);
  }, [filteredRows, selectedIndices]);

  const isAllSelected =
    filteredRows.length > 0 &&
    filteredRows.every((r) => selectedIndices.has(r.index));

  const toggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedIndices(
        (prev) => new Set([...prev].filter((i) => !filteredRows.some((r) => r.index === i)))
      );
    } else {
      setSelectedIndices(
        (prev) => new Set([...prev, ...filteredRows.map((r) => r.index)])
      );
    }
  };

  const toggleRow = (index: number) => {
    setSelectedIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const openMoveToFavoritesModal = () => {
    if (selectedCount === 0) return;
    setModal("moveToFavorites");
  };

  const openRemoveModal = () => {
    if (selectedCount === 0) return;
    setModal("remove");
  };

  const confirmMoveToFavorites = () => {
    filteredRows
      .filter((r) => selectedIndices.has(r.index))
      .forEach((r) => addFavorite(r.product.id));
    setModal(null);
  };

  const confirmRemove = () => {
    const toRemove = filteredRows
      .filter((r) => selectedIndices.has(r.index))
      .map((r) => r.index);
    removeCartItems(toRemove);
    setSelectedIndices((prev) => {
      const next = new Set(prev);
      toRemove.forEach((i) => next.delete(i));
      return next;
    });
    setModal(null);
    refresh();
  };

  const handleRemoveRow = (index: number) => {
    removeCartItem(index);
    setSelectedIndices((prev) => {
      const next = new Set<number>();
      prev.forEach((i) => {
        if (i === index) return;
        next.add(i > index ? i - 1 : i);
      });
      return next;
    });
    refresh();
  };

  const handleMoveToFavoritesRow = (productId: string) => {
    addFavorite(productId);
  };

  if (!mounted) {
    return <p className="text-emerald-700">{dict.empty}</p>;
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-emerald-700 mb-4">{dict.empty}</p>
        <Link
          href={`/${locale}/category`}
          className="inline-block px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
        >
          {dict.continueShopping}
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Left: main content */}
      <div className="flex-1 min-w-0">
        {/* Tabs */}
        <div className="flex gap-6 border-b border-gray-200 mb-4">
          <button
            type="button"
            onClick={() => setTab("all")}
            className={`pb-3 px-1 font-medium border-b-2 -mb-px transition-colors ${
              tab === "all"
                ? "text-emerald-600 border-emerald-600"
                : "text-gray-500 border-transparent hover:text-gray-700"
            }`}
          >
            {dict.tabAll}({rows.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("discount")}
            className={`pb-3 px-1 font-medium border-b-2 -mb-px transition-colors ${
              tab === "discount"
                ? "text-emerald-600 border-emerald-600"
                : "text-gray-500 border-transparent hover:text-gray-700"
            }`}
          >
            {dict.tabDiscount}({rows.length})
          </button>
        </div>

        {/* Top bar: select all + actions */}
        <div className="flex flex-wrap items-center gap-4 py-3 border-b border-gray-100">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={isAllSelected}
              onChange={toggleSelectAll}
              className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
            />
            <span className="text-sm text-gray-700">{dict.selectAll}</span>
          </label>
          <button
            type="button"
            onClick={openMoveToFavoritesModal}
            disabled={selectedCount === 0}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {dict.moveToFavorites}
          </button>
          <button
            type="button"
            onClick={openRemoveModal}
            disabled={selectedCount === 0}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {dict.remove}
          </button>
          {/* Filters: right side */}
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="text-sm border border-gray-300 rounded px-2 py-1.5 text-gray-700 bg-white"
              aria-label={dict.filterCategory}
            >
              <option value="">{dict.filterCategory}</option>
              {categories.map((c) => (
                <option key={c.key} value={c.key}>
                  {locale === "zh" ? c.labelZh : c.labelEn}
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
              className="text-sm border border-gray-300 rounded px-2 py-1.5 text-gray-700 bg-white"
              aria-label={dict.filterStatus}
            >
              <option value="all">{dict.statusAll}</option>
              <option value="inStock">{dict.statusInStock}</option>
              <option value="outOfStock">{dict.statusOutOfStock}</option>
            </select>
            <input
              type="search"
              placeholder={dict.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="text-sm border border-gray-300 rounded px-2 py-1.5 w-40 sm:w-52 text-gray-700 placeholder-gray-400"
            />
          </div>
        </div>

        {/* Product rows */}
        <ul className="divide-y divide-gray-200">
          {filteredRows.map(({ item, product, index }) => {
            const name = locale === "zh" ? product.name : product.nameEn;
            const imgSrc = product.imageUrl || getPlaceholderImage(product);
            const checked = selectedIndices.has(index);
            const services = item.services;
            return (
              <li
                key={`${item.productId}-${item.size ?? ""}-${index}`}
                className="py-4 flex flex-wrap sm:flex-nowrap gap-3 items-start"
              >
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleRow(index)}
                    className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500 flex-shrink-0"
                    aria-label={dict.selectAll}
                  />
                  <Link
                    href={`/${locale}/product/${product.id}`}
                    className="relative w-20 h-20 rounded overflow-hidden bg-emerald-50 flex-shrink-0"
                  >
                    <Image
                      src={imgSrc}
                      alt={name}
                      fill
                      className="object-cover"
                      unoptimized={imgSrc.startsWith("https://placehold.co")}
                    />
                  </Link>
                </div>
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/${locale}/product/${product.id}`}
                    className="font-medium text-emerald-900 hover:underline block"
                  >
                    {name}
                  </Link>
                  {/* 所选服务 - placeholder */}
                  <div className="mt-1 text-xs text-gray-500 space-y-0.5">
                    <span>{dict.servicePlan}: {services?.plan ?? "—"}</span>
                    <span className="mx-2">|</span>
                    <span>{dict.serviceGift}: {services?.gift ?? "—"}</span>
                    <span className="mx-2">|</span>
                    <span>{dict.serviceTime}: {services?.serviceTime ?? "—"}</span>
                    <span className="mx-2">|</span>
                    <span>{dict.afterSale}: {services?.afterSale ?? "—"}</span>
                  </div>
                  {item.size && (
                    <p className="text-sm text-emerald-600 mt-0.5">
                      {locale === "zh" ? "尺寸" : "Size"}: {item.size}
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full sm:w-auto">
                  <p className="text-emerald-700 font-semibold whitespace-nowrap">
                    ¥{product.price}
                  </p>
                  <div className="flex items-center border border-gray-300 rounded overflow-hidden">
                    <button
                      type="button"
                      onClick={() => {
                        updateCartItem(index, Math.max(1, item.quantity - 1));
                        refresh();
                      }}
                      className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100"
                      aria-label="-"
                    >
                      −
                    </button>
                    <span className="w-10 h-8 flex items-center justify-center text-sm text-center border-x border-gray-300 bg-white">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        updateCartItem(index, item.quantity + 1);
                        refresh();
                      }}
                      className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100"
                      aria-label="+"
                    >
                      +
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleMoveToFavoritesRow(product.id)}
                      className="text-sm text-gray-600 hover:text-emerald-600"
                    >
                      {dict.moveToFavorites}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemoveRow(index)}
                      className="text-sm text-red-600 hover:underline"
                    >
                      {dict.remove}
                    </button>
                  </div>
                </div>
                <div className="font-semibold text-emerald-800 text-right w-full sm:w-20">
                  ¥{item.quantity * product.price}
                </div>
              </li>
            );
          })}
        </ul>
        {filteredRows.length === 0 && (
          <p className="py-8 text-center text-gray-500 text-sm">
            {dict.empty}
          </p>
        )}
      </div>

      {/* Right: settlement sidebar */}
      <aside className="w-full lg:w-80 flex-shrink-0">
        <div className="lg:sticky lg:top-4 border border-gray-200 rounded-lg bg-gray-50 p-4">
          <h2 className="font-semibold text-emerald-900 mb-3">
            {dict.settlementDetails}
          </h2>
          {selectedCount === 0 ? (
            <>
              <div className="flex justify-center py-6 text-gray-300">
                <svg
                  className="w-16 h-16"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                <span className="ml-1 text-xs text-emerald-500 font-medium align-bottom">空</span>
              </div>
              <p className="text-sm text-gray-500 text-center">
                {dict.selectItemsToViewPrice}
              </p>
            </>
          ) : null}
          <div className="mt-3 flex justify-between items-center">
            <span className="font-medium text-gray-700">{dict.total}</span>
            <span className="text-lg font-semibold text-emerald-600">
              ¥{selectedTotal}
            </span>
          </div>
          {selectedCount > 0 ? (
            <Link
              href={`/${locale}/checkout`}
              className="mt-4 block w-full text-center py-3 bg-emerald-600 text-white font-medium rounded-lg hover:bg-emerald-700"
            >
              {dict.placeOrder}
            </Link>
          ) : (
            <span
              className="mt-4 block w-full text-center py-3 bg-gray-300 text-gray-500 font-medium rounded-lg cursor-not-allowed"
              aria-disabled="true"
            >
              {dict.placeOrder}
            </span>
          )}
        </div>
      </aside>

      {/* Modals */}
      {modal === "moveToFavorites" && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-move-title"
        >
          <div className="bg-white rounded-lg shadow-xl max-w-sm w-full p-5">
            <p id="modal-move-title" className="text-gray-800 font-medium">
              {dict.confirmMoveToFavorites}
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setModal(null)}
                className="px-4 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-50"
              >
                {dict.cancel}
              </button>
              <button
                type="button"
                onClick={confirmMoveToFavorites}
                className="px-4 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-700"
              >
                {dict.confirm}
              </button>
            </div>
          </div>
        </div>
      )}
      {modal === "remove" && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-remove-title"
        >
          <div className="bg-white rounded-lg shadow-xl max-w-sm w-full p-5">
            <p id="modal-remove-title" className="text-gray-800 font-medium">
              {dict.confirmRemoveItems.replace("{{count}}", String(selectedCount))}
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setModal(null)}
                className="px-4 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-50"
              >
                {dict.cancel}
              </button>
              <button
                type="button"
                onClick={confirmRemove}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                {dict.confirm}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
