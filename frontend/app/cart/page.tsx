"use client";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cartStore";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const { items, removeItem, updateQty, totalPrice, clearCart } = useCartStore();
  const router = useRouter();
  const total  = totalPrice();
  const ship   = total >= 100 ? 0 : 12;

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-32 text-center">
        <p className="text-6xl mb-6">🛒</p>
        <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
        <Link href="/products" className="btn-primary inline-block">Shop Now</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-10">Cart ({items.length})</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-4">
          {items.map(({ product, quantity }) => (
            <div key={product.id} className="flex gap-6 bg-white border border-gray-200 rounded-2xl p-4">
              <div className="relative w-24 h-24 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                {product.image && (
                  <Image src={product.image} alt={product.name} fill className="object-cover" sizes="96px" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold truncate">{product.name}</h3>
                <p className="text-gray-500 text-sm">{product.category_name}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-3 bg-gray-100 rounded-full px-2 py-1">
                    <button onClick={() => updateQty(product.id, quantity - 1)}
                      className="w-6 h-6 flex items-center justify-center text-lg hover:opacity-60">−</button>
                    <span className="text-sm font-bold w-5 text-center">{quantity}</span>
                    <button onClick={() => updateQty(product.id, quantity + 1)}
                      className="w-6 h-6 flex items-center justify-center text-lg hover:opacity-60">+</button>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold">
                      ${(parseFloat(product.price) * quantity).toFixed(2)}
                    </span>
                    <button onClick={() => removeItem(product.id)}
                      className="text-gray-300 hover:text-red-500 transition-colors text-lg">✕</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <button onClick={clearCart} className="text-sm text-red-500 hover:text-red-700 transition-colors">
            Clear cart
          </button>
        </div>

        {/* Summary */}
        <div className="bg-gray-50 rounded-2xl p-6 h-fit sticky top-6">
          <h2 className="font-bold text-xl mb-6">Order Summary</h2>
          <div className="space-y-3 text-sm mb-6">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span>{ship === 0 ? "FREE" : `$${ship.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between font-bold text-base pt-3 border-t">
              <span>Total</span>
              <span>${(total + ship).toFixed(2)} CAD</span>
            </div>
          </div>
          <button onClick={() => router.push("/checkout")} className="btn-primary w-full">
            Checkout → ${(total + ship).toFixed(2)}
          </button>
          <Link href="/products" className="block text-center text-sm text-gray-500 mt-4 hover:text-gray-700 transition-colors">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}