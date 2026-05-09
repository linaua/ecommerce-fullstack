'use client';
import { useState } from "react";
import { ProductCard } from "./ProductCard";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import type { Product } from "@/types";

interface Props {
  initialProducts: Product[];
  totalCount:      number;
}

const SORT_OPTIONS = [
  { value: "-created_at", label: "Newest"            },
  { value: "price",       label: "Price: Low to High" },
  { value: "-price",      label: "Price: High to Low" },
];

export function ProductGrid({ initialProducts, totalCount }: Props) {
  const router       = useRouter();
  const pathname     = usePathname();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && updateParam("search", search)}
          className="flex-1 px-4 py-2.5 border border-gray-300 rounded-xl text-sm
                     focus:outline-none focus:ring-2 focus:ring-gray-900"
        />
        <select
          defaultValue={searchParams.get("ordering") || ""}
          onChange={(e) => updateParam("ordering", e.target.value)}
          className="px-4 py-2.5 border border-gray-300 rounded-xl text-sm
                     focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white"
        >
          <option value="">Sort by</option>
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
          <input
            type="checkbox"
            checked={searchParams.get("in_stock") === "true"}
            onChange={(e) => updateParam("in_stock", e.target.checked ? "true" : "")}
            className="w-4 h-4 accent-gray-900"
          />
          In Stock Only
        </label>
      </div>

      <p className="text-sm text-gray-500 mb-6">{totalCount} products</p>

      {initialProducts?.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-5xl mb-4">🔍</p>
          <p className="text-lg font-medium">No products found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {(initialProducts ?? []).map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}