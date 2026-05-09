"use client";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCartStore } from "@/store/cartStore";

export function CartDrawer() {
const { items, isOpen, closeCart, removeItem, updateQty, totalPrice } = useCartStore();
 const total = totalPrice();
 const ship  = total >= 100 ? 0 : 12;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div key="bd" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            exit={{ opacity: 0 }} onClick={closeCart}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm" />

          <motion.div key="drawer"
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 35 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md
                       bg-white flex flex-col shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-lg font-bold">Cart ({items.length})</h2>
              <button onClick={closeCart}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors">✕</button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <p className="text-5xl mb-4">🛍️</p>
                  <p className="font-semibold text-lg mb-2">Your cart is empty</p>
                  <button onClick={closeCart} className="btn-outline mt-4">Continue Shopping</button>
                </div>
              ) : (
                items.map(({ product, quantity }) => (
                  <div key={product.id} className="flex gap-4">
                    <div className="relative w-20 h-24 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                      {product.image && (
                        <Image src={product.image} alt={product.name} fill
                          className="object-cover" sizes="80px" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm truncate">{product.name}</p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2 bg-gray-100 rounded-full px-2 py-1">
                          <button onClick={() => updateQty(product.id, quantity - 1)}
                            className="w-5 h-5 flex items-center justify-center text-base hover:opacity-60">−</button>
                          <span className="text-xs font-bold w-4 text-center">{quantity}</span>
                          <button onClick={() => updateQty(product.id, quantity + 1)}
                            className="w-5 h-5 flex items-center justify-center text-base hover:opacity-60">+</button>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm">
                            ${(parseFloat(product.price) * quantity).toFixed(2)}
                          </span>
                          <button onClick={() => removeItem(product.id)}
                            className="text-gray-300 hover:text-red-500 transition-colors">✕</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t p-6 space-y-4">
                {total < 100 && (
                  <div>
                    <p className="text-xs text-gray-500 mb-1.5">
                      Add ${(100 - total).toFixed(2)} for free shipping
                    </p>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div className="h-full bg-gray-900 rounded-full"
                        animate={{ width: `${(total / 100) * 100}%` }} />
                    </div>
                  </div>
                )}
                <div className="flex justify-between font-bold text-base">
                  <span>Total</span>
                  <span>${(total + ship).toFixed(2)} CAD</span>
                </div>
                <Link href="/checkout" onClick={closeCart} className="btn-primary block text-center">
                  Checkout → ${(total + ship).toFixed(2)}
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
