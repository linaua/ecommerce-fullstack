'use client';
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import type { Product } from "@/types";
import { useState } from "react";

export function ProductCard({ product }: { product: Product }) {
  const addItem  = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative overflow-hidden rounded-2xl bg-gray-100 aspect-[3/4]">
        {product.image && (
          <Image src={product.image} alt={product.name} fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
        )}
        {product.discount_percent && (
          <span className="absolute top-3 left-3 bg-red-500 text-white
                           text-xs font-bold px-2 py-1 rounded-full">
            -{product.discount_percent}%
          </span>
        )}
        {!product.in_stock && (
          <span className="absolute top-3 left-3 bg-gray-900 text-white
                           text-xs font-bold px-2 py-1 rounded-full">
            Sold Out
          </span>
        )}
        {product.in_stock && (
          <button onClick={handleAdd}
            className="absolute bottom-3 left-3 right-3 bg-white text-gray-900
                       text-sm font-semibold py-2.5 rounded-xl shadow-lg
                       opacity-0 group-hover:opacity-100 transition-all duration-300
                       hover:bg-gray-900 hover:text-white">
            {added ? "✓ Added!" : "Quick Add"}
          </button>
        )}
      </div>
      <div className="mt-4 space-y-1">
        <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">
          {product.category_name}
        </p>
        <h3 className="font-semibold text-gray-900 group-hover:opacity-60 transition-opacity truncate">
          {product.name}
        </h3>
        <div className="flex items-center gap-2">
          <span className="font-bold">${product.price}</span>
          {product.compare_price && (
            <span className="text-gray-400 text-sm line-through">${product.compare_price}</span>
          )}
        </div>
      </div>
    </Link>
  );
}