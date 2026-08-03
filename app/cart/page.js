"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-semibold mb-2">Your cart is empty</h1>
        <p className="text-gray-500 mb-6">
          Looks like you haven&apos;t added anything yet.
        </p>
        <Link
          href="/"
          className="inline-block bg-brand text-white px-5 py-2.5 rounded-md hover:bg-brand-light"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-3 gap-10">
      <div className="md:col-span-2">
        <h1 className="text-2xl font-semibold mb-6">Your cart</h1>

        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 border border-gray-200 rounded-lg p-4 bg-white"
            >
              <div className="relative w-20 h-20 flex-shrink-0 bg-gray-100 rounded-md overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>

              <div className="flex-1">
                <p className="font-medium">{item.name}</p>
                <p className="text-gray-500">${item.price.toFixed(2)}</p>
              </div>

              <select
                value={item.quantity}
                onChange={(e) =>
                  updateQuantity(item.id, Number(e.target.value))
                }
                className="border border-gray-300 rounded-md px-2 py-1"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>

              <p className="w-20 text-right font-medium">
                ${(item.price * item.quantity).toFixed(2)}
              </p>

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-gray-400 hover:text-red-600 text-sm ml-2"
                aria-label={`Remove ${item.name}`}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="border border-gray-200 rounded-lg p-5 bg-white sticky top-24">
          <h2 className="font-semibold mb-4">Order summary</h2>
          <div className="flex justify-between text-gray-600 mb-2">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <p className="text-sm text-gray-400 mb-4">
            Shipping and taxes calculated at checkout.
          </p>
          <Link
            href="/checkout"
            className="block text-center bg-brand text-white font-medium rounded-md py-3 hover:bg-brand-light transition-colors"
          >
            Proceed to checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
