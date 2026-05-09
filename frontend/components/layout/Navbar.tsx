'use client';

import Link from "next/link";
import { useCartStore } from "@/store/cartStore";

export function Navbar() {
  const openCart = useCartStore((state) => state.openCart);
  const totalItems = useCartStore((state) => state.totalItems());

  return (
    <header className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link href="/" className="text-2xl font-bold tracking-tight text-gray-900">
            Élume
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <Link href="/" className="hover:text-gray-900 transition-colors">Home</Link>
            <Link href="/products" className="hover:text-gray-900 transition-colors">Products</Link>
            <Link href="/cart" className="hover:text-gray-900 transition-colors">Cart</Link>
            <Link href="/auth/login" className="hover:text-gray-900 transition-colors">Sign In</Link>
          </nav>

          <button
            type="button"
            onClick={openCart}
            className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50"
          >
            <span>🛒</span>
            <span>Cart</span>
            {totalItems > 0 && (
              <span className="inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-gray-900 px-2 text-xs font-semibold text-white">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
