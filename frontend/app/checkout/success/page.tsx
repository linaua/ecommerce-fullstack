"use client";
import { useEffect } from "react";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";

export default function CheckoutSuccessPage() {
  const clearCart = useCartStore((s) => s.clearCart);

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-7xl mb-6">✅</div>
        <h1 className="text-4xl font-bold mb-4">Order Confirmed!</h1>
        <p className="text-gray-500 mb-2">
          Thank you for your purchase! A confirmation will be sent to your email.
        </p>
        <p className="text-sm text-gray-400 mb-10">
          Your order is being processed and will ship soon.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/dashboard" className="btn-outline">View Orders</Link>
          <Link href="/products" className="btn-primary">Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}