"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getUser } from "@/lib/auth";
import { getOrders, type Order } from "@/lib/orders";

export function AccountClient({
  locale,
  dict,
}: {
  locale: string;
  dict: Record<string, string>;
}) {
  const [user, setUser] = useState<{ id: string; name: string } | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setUser(getUser());
    setOrders(getOrders());
    setMounted(true);
  }, []);

  if (!mounted) return null;

  if (!user) {
    return (
      <p className="text-emerald-700">
        请先 <Link href={`/${locale}/login`} className="text-emerald-600 hover:underline">登录</Link>。
      </p>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-emerald-800 font-medium">当前用户：{user.name}</p>
      </div>
      <div>
        <h2 className="text-lg font-semibold text-emerald-900 mb-4">{dict.orders}</h2>
        {orders.length === 0 ? (
          <p className="text-emerald-700">{dict.noOrders}</p>
        ) : (
          <ul className="divide-y divide-emerald-100">
            {orders.map((order) => (
              <li key={order.id} className="py-4">
                <p className="font-medium text-emerald-900">
                  {dict.orderId}: {order.id}
                </p>
                <p className="text-sm text-emerald-600">
                  {dict.orderTime}: {new Date(order.createdAt).toLocaleString(locale === "zh" ? "zh-CN" : "en-US")}
                </p>
                <p className="text-emerald-800">
                  {dict.orderTotal}: ¥{order.total}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div>
        <Link
          href={`/${locale}/account/favorites`}
          className="text-emerald-600 hover:underline"
        >
          我的收藏
        </Link>
      </div>
    </div>
  );
}
