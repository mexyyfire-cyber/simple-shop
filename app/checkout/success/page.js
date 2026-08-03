"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CheckoutSuccessPage() {
  const { clearCart } = useCart();

  // Empty the cart once the customer lands back here after a successful payment.
  useEffect(() => {
    clearCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="text-center py-24 max-w-md mx-auto">
      <div className="w-14 h-14 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-6 text-2xl">
        ✓
      </div>
      <h1 className="text-2xl font-semibold mb-2">Payment successful</h1>
      <p className="text-gray-500 mb-8">
        Thanks for your order! A confirmation has been sent to your email.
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
