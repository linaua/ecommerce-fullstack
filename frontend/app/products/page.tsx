import { Suspense } from "react";
import { productsApi } from "@/lib/api";
import { ProductGrid } from "@/components/products/ProductGrid";

export const metadata = { title: "Shop" };

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Record<string, string>;
}) {
  const params: Record<string, string> = {};
  if (searchParams.category) params["category__slug"] = searchParams.category;
  if (searchParams.search)   params["search"]         = searchParams.search;
  if (searchParams.ordering) params["ordering"]       = searchParams.ordering;
  if (searchParams.in_stock) params["in_stock"]       = searchParams.in_stock;

  let data = { results: [] as import("@/types").Product[], count: 0 };
  try {
    data = await productsApi.list(params);
  } catch {}

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-10">Shop All</h1>
      <ProductGrid initialProducts={data.results} totalCount={data.count} />
    </div>
  );
}