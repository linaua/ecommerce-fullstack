import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { productsApi } from "@/lib/api";
import { AddToCartButton } from "@/components/products/AddToCartButton";

export async function generateMetadata({ params }: { params: { id: string } }) {
  try {
    const p = await productsApi.detail(params.id);
    return { title: p.name };
  } catch {
    return { title: "Product" };
  }
}

export default async function ProductPage({ params }: { params: { id: string } }) {
  let product: import("@/types").Product;
  try {
    product = await productsApi.detail(params.id);
  } catch {
    notFound();
  }

  const discount = product.discount_percent;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Image */}
        <div className="relative aspect-square bg-gray-100 rounded-2xl overflow-hidden">
          {product.image && (
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          )}
          {discount && (
            <span className="absolute top-4 left-4 bg-red-500 text-white
                             text-xs font-bold px-2 py-1 rounded-full">
              -{discount}%
            </span>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <p className="text-sm text-gray-400 font-medium uppercase tracking-widest mb-2">
            {product.category_name}
          </p>
          <h1 className="text-4xl font-bold mb-4">{product.name}</h1>

          {product.avg_rating && (
            <div className="flex items-center gap-2 mb-6">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={
                    i < Math.floor(product.avg_rating!) ? "text-yellow-400" : "text-gray-200"
                  }>★</span>
                ))}
              </div>
              <span className="text-sm text-gray-500">
                {product.avg_rating} ({product.reviews.length} reviews)
              </span>
            </div>
          )}

          <div className="flex items-baseline gap-3 mb-8">
            <span className="text-4xl font-bold">${product.price}</span>
            {product.compare_price && (
              <span className="text-xl text-gray-400 line-through">
                ${product.compare_price}
              </span>
            )}
          </div>

          <p className="text-gray-600 leading-relaxed mb-10">{product.description}</p>

          <AddToCartButton product={product} />

          {!product.in_stock && (
            <p className="text-red-500 text-sm mt-3 font-medium">⚠ Out of stock</p>
          )}
        </div>
      </div>
    </div>
  );
}