'use client';
import { useState } from "react";
import { useCartStore } from "@/store/cartStore";
import type { Product } from "@/types";

export function AddToCartButton({ product }: { product: Product }) {
  const addItem  = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (!product.in_stock) {
    return (
      <button disabled className="btn-primary w-full opacity-50 cursor-not-allowed">
        Out of Stock
      </button>
    );
  }

  return (
    <button onClick={handleAdd} className="btn-primary w-full py-4 text-base">
      {added ? "✓ Added to Cart!" : "Add to Cart"}
    </button>
  );
}