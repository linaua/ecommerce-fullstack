'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { ordersApi } from '@/lib/api';
import PreviousMap_ from 'postcss/lib/previous-map';

interface FormData {
  shipping_name: string;
  shipping_email: string;
  shipping_address: string;
  shipping_city: string;
  shipping_postal_code: string;
  shipping_country: string;
}

export default function CheckoutForm() {
  const router = useRouter();
  const items = useCartStore(s => s.items);
  const user = useAuthStore(s => s.user);
  const clearCart = useCartStore(s => s.clearCart);
  const totalPrice = useCartStore(s => s.totalPrice);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState<FormData>({
    shipping_name: user ? `${user.first_name} ${user.last_name}`.trim() : '',
    shipping_email: user?.email || '',
    shipping_address: '',
    shipping_city: '',
    shipping_postal_code: '',
    shipping_country: 'Canada',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await ordersApi.createCheckout({
        items: items.map(i => ({ product_id: i.product.id, quantity: i.quantity })),
        ...formData,
      });
      clearCart();
      router.push(data.url);
    } catch (err: any) {
      setError(err.message || 'Checkout failed');
    } finally {
      setLoading(false);
    }
  };

  const total = totalPrice();

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Checkout</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-xl font-semibold">Shipping Information</h2>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <div>
            <label className="block text-sm font-medium mb-1">Full Name</label>
            <input
              name="shipping_name"
              autoComplete="off"
              value={formData.shipping_name}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              name="shipping_email"
               autoComplete="off"
              type="email"
              value={formData.shipping_email}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Address</label>
            <input
              type="text"
              name="addr_line1"
              id="addr_line1"
              autoComplete="nope"
              defaultValue=""
              onChange={(e)=>setFormData(prev => ({ ...prev, shipping_address: e.target.value }))}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">City</label>
              <input
              type="text"
                name="city_field"
                 autoComplete="nope"
                defaultValue=""
                onChange={(e)=>setFormData(prev => ({ ...prev, shipping_city: e.target.value }))}
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Postal Code</label>
              <input
              type="text"
                name="postal_field"
                autoComplete="nope"
                defaultValue=""
                onChange={(e)=>setFormData(prev => ({ ...prev, shipping_postal_code: e.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Country</label>
            <input
              name="shipping_country"
               autoComplete="off"
              value={formData.shipping_country}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 disabled:opacity-50 mt-4"
          >
            {loading ? 'Processing...' : 'Pay with Stripe →'}
          </button>
          <p className="text-center text-xs text-gray-500">
            🔒 Secure payment via Stripe. Your info is encrypted.
          </p>
        </form>

        <div className="bg-gray-50 rounded-2xl p-6 h-fit">
          <h2 className="text-xl font-semibold mb-4">Your Order</h2>
          <div className="space-y-3">
            {items.map(item => (
              <div key={item.product.id} className="flex justify-between text-sm">
                <span>{item.product.name} x {item.quantity}</span>
                <span>${(Number(item.product.price) * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t mt-4 pt-4 flex justify-between font-semibold">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
