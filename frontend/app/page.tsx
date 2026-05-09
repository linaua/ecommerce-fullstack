import { productsApi } from "@/lib/api";
import { ProductCard } from "@/components/products/ProductCard";

import Link from "next/link";
import { Suspense } from "react";

export default async function HomePage() {
  let featured: import("@/types").Product[] = [];
  try {
    featured = await productsApi.featured();
  } catch {}

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-widest text-gray-500 uppercase mb-4">
              New Collection
            </p>
            <h1 className="text-6xl font-bold leading-tight tracking-tight mb-6">
              Refined.<br />
              <span className="text-gray-400">Minimal.</span><br />
              Timeless.
            </h1>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Curated essentials crafted for intentional living.
            </p>
            <div className="flex gap-4">
              <Link href="/products" className="btn-primary">Shop Now</Link>
              <Link href="/products" className="btn-outline">Explore</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured */}
      {featured.length > 0 && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-12">
              <h2 className="text-4xl font-bold">Featured</h2>
              <Link href="/products" className="text-sm font-semibold hover:opacity-60 transition">
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featured.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            {[
              { icon: "🌿", title: "Sustainably Made",  desc: "Ethically sourced materials." },
              { icon: "✦",  title: "Curated Quality",   desc: "Handpicked for you."          },
              { icon: "📦", title: "Free Shipping $100+",desc: "On all qualifying orders."   },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="p-8">
                <div className="text-4xl mb-4">{icon}</div>
                <h3 className="text-lg font-semibold mb-2">{title}</h3>
                <p className="text-gray-500 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}