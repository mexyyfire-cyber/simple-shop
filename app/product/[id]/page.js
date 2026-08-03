"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProductById } from "@/data/products";
import { useCart } from "@/context/CartContext";

export default function ProductPage({ params }) {
  const { id } = use(params);
  const product = getProductById(id);
  const { addToCart } = useCart();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  if (!product) {
    notFound();
  }

  function handleAddToCart() {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  async function handleBuyNow() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: [
            {
              id: product.id,
              name: product.name,
              price: product.price,
              image: product.image,
              quantity,
            },
          ],
        }),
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
    <div className="grid md:grid-cols-2 gap-10">
      <div className="relative w-full aspect-square bg-gray-100 rounded-xl overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      <div>
        <h1 className="text-2xl font-semibold">{product.name}</h1>
        <p className="text-xl text-gray-700 mt-2">${product.price.toFixed(2)}</p>
        <p className="text-gray-500 mt-4 leading-relaxed">{product.description}</p>

        <div className="flex items-center gap-3 mt-6">
          <label htmlFor="quantity" className="text-sm text-gray-600">
            Quantity
          </label>
          <select
            id="quantity"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="border border-gray-300 rounded-md px-2 py-1"
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>

        {error && (
          <p className="text-red-600 text-sm mt-4" role="alert">
            {error}
          </p>
        )}

        <div className="flex gap-3 mt-6">
          <button
            onClick={handleAddToCart}
            className="flex-1 border border-brand text-brand font-medium rounded-md py-3 hover:bg-gray-50 transition-colors"
          >
            {added ? "Added ✓" : "Add to cart"}
          </button>
          <button
            onClick={handleBuyNow}
            disabled={loading}
            className="flex-1 bg-brand text-white font-medium rounded-md py-3 hover:bg-brand-light transition-colors disabled:opacity-60"
          >
            {loading ? "Redirecting..." : "Buy now"}
          </button>
        </div>
      </div>
    </div>
  );
}
