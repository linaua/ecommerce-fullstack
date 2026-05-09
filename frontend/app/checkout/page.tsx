"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { ordersApi } from "@/lib/api";
import Link from "next/link";

interface ShippingForm {
  shipping_name: string; shipping_email: string;
  shipping_address: string; shipping_city: string;
  shipping_postal_code: string; shipping_country: string;
}

export default function CheckoutPage() {
  const router  = useRouter();
  const { items, totalPrice } = useCartStore();
  const { user, isAuth }      = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState<string | null>(null);
  const [form, setForm] = useState<ShippingForm>({
    shipping_name:        user ? `${user.first_name} ${user.last_name}`.trim() : "",
    shipping_email:       user?.email || "",
    shipping_address:     "",
    shipping_city:        "",
    shipping_postal_code: "",
    shipping_country:     "Canada",
  });

  if (!isAuth) {
    return (
      <div className="max-w-lg mx-auto px-4 py-32 text-center">
        <h2 className="text-2xl font-bold mb-4">Sign in to checkout</h2>
        <Link href="/auth/login" className="btn-primary inline-block">Sign In</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-32 text-center">
        <h2 className="text-2xl font-bold mb-4">Cart is empty</h2>
        <Link href="/products" className="btn-primary inline-block">Shop Now</Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const { url } = await ordersApi.createCheckout({
        ...form,
        items: items.map((i) => ({ product_id: i.product.id, quantity: i.quantity })),
      });
      window.location.href = url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed");
      setLoading(false);
    }
  };

  const Field = ({ label, name, type = "text", required = true }: {
    label: string; name: keyof ShippingForm; type?: string; required?: boolean;
  }) => (
    <div>
      <label className="block text-sm font-semibold mb-1.5 text-gray-700">{label}</label>
      <input
        type={type}
        value={form[name]}
        onChange={(e) => setForm({ ...form, [name]: e.target.value })}
        required={required}
        className="input-field"
      />
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-10">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <form onSubmit={handleSubmit} className="space-y-5">
          <h2 className="text-xl font-bold">Shipping Information</h2>
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
              {error}
            </div>
          )}
          <Field label="Full Name"    name="shipping_name" />
          <Field label="Email"        name="shipping_email"       type="email" />
          <Field label="Address"      name="shipping_address" />
          <div className="grid grid-cols-2 gap-4">
            <Field label="City"        name="shipping_city" />
            <Field label="Postal Code" name="shipping_postal_code" />
          </div>
          <Field label="Country"      name="shipping_country" />

          <button type="submit" disabled={loading} className="btn-primary w-full py-4 text-base">
            {loading ? "Redirecting to Stripe..." : "Pay with Stripe →"}
          </button>
          <p className="text-xs text-gray-500 text-center">
            🔒 Secure payment via Stripe. Your info is encrypted.
          </p>
        </form>

        {/* Order Summary */}
        <div className="bg-gray-50 rounded-2xl p-6 h-fit">
          <h2 className="font-bold text-xl mb-6">Your Order</h2>
          <div className="space-y-3 mb-6">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex justify-between text-sm">
                <span className="text-gray-600 truncate flex-1 mr-2">
                  {product.name} × {quantity}
                </span>
                <span className="font-semibold flex-shrink-0">
                  ${(parseFloat(product.price) * quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
          <div className="border-t pt-4">
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>${totalPrice().toFixed(2)} CAD</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}