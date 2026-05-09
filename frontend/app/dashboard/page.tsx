"use client";
import { useEffect, useState } from "react";
import { useRouter }   from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { ordersApi }   from "@/lib/api";
import type { Order }  from "@/types";

const STATUS_COLORS: Record<string, string> = {
  pending:    "bg-yellow-100 text-yellow-700",
  paid:       "bg-blue-100   text-blue-700",
  processing: "bg-purple-100 text-purple-700",
  shipped:    "bg-indigo-100 text-indigo-700",
  delivered:  "bg-green-100  text-green-700",
  cancelled:  "bg-red-100    text-red-700",
  refunded:   "bg-gray-100   text-gray-700",
};

export default function DashboardPage() {
  const router    = useRouter();
  const { user, isAuth } = useAuthStore();
  const [orders,  setOrders]  = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuth) { router.push("/auth/login"); return; }
    const fn = user?.is_staff ? ordersApi.adminList : ordersApi.list;
    fn().then((data: any) => setOrders(data?.results ?? data))
  }, [isAuth, user, router]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-4xl font-bold">
            {user?.is_staff ? "Admin Dashboard" : "My Orders"}
          </h1>
          <p className="text-gray-500 mt-1">Hello, {user?.first_name || user?.username}!</p>
        </div>
        {user?.is_staff && (
          <a href="/admin/" target="_blank"
            className="btn-outline text-sm">
            Django Admin →
          </a>
        )}
      </div>

      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-24 bg-gray-100 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-5xl mb-4">📦</p>
          <p className="text-lg font-medium">No orders yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {(orders??[]).map((order) => (
            <div key={order.id}
              className="bg-white border border-gray-200 rounded-2xl p-6
                         hover:shadow-sm transition-shadow">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-gray-400 font-mono mb-1">
                    #{order.id.slice(0, 8).toUpperCase()}
                  </p>
                  <p className="font-bold text-lg">
                    ${parseFloat(order.total_amount).toFixed(2)} CAD
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    {order.items.length} item{order.items.length !== 1 ? "s" : ""} ·{" "}
                    {new Date(order.created_at).toLocaleDateString("en-US", {
                      month: "long", day: "numeric", year: "numeric",
                    })}
                  </p>
                  <p className="text-sm text-gray-500">
                    {order.shipping_name} — {order.shipping_city}
                  </p>
                </div>
                <span className={`text-xs font-bold px-3 py-1.5 rounded-full capitalize
                  ${STATUS_COLORS[order.status] || "bg-gray-100 text-gray-700"}`}>
                  {order.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}