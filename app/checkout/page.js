"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

export default function CheckoutPage() {
  const { items, subtotal } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState(user?.email || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-semibold mb-2">Nothing to check out</h1>
        <p className="text-gray-500 mb-6">Your cart is empty right now.</p>
        <Link
          href="/"
          className="inline-block bg-brand text-white px-5 py-2.5 rounded-md hover:bg-brand-light"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  async function handlePay(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, customerEmail: email }),
      });

      const data = await res.json();

      if (!res.ok || !data.url) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      router.push(data.url);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <div className="grid md:grid-cols-3 gap-10">
      <div className="md:col-span-2">
        <h1 className="text-2xl font-semibold mb-6">Checkout</h1>

        <form onSubmit={handlePay} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              Email for receipt
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>

          <p className="text-sm text-gray-500">
            You&apos;ll enter your card details securely on the next screen,
            powered by Stripe.
          </p>

          {error && (
            <p className="text-red-600 text-sm" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand text-white font-medium rounded-md py-3 hover:bg-brand-light transition-colors disabled:opacity-60"
          >
            {loading ? "Redirecting to Stripe..." : `Pay $${subtotal.toFixed(2)}`}
          </button>
        </form>
      </div>

      <div>
        <div className="border border-gray-200 rounded-lg p-5 bg-white sticky top-24">
          <h2 className="font-semibold mb-4">Order summary</h2>
          <ul className="space-y-2 mb-4">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between text-sm text-gray-600">
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="flex justify-between font-medium border-t border-gray-200 pt-3">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
