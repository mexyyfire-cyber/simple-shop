const products = [
  {
    id: "1",
    name: "Classic Canvas Backpack",
    price: 59.99,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
    description:
      "A durable canvas backpack with padded laptop sleeve, perfect for daily commutes or weekend trips.",
  },
  {
    id: "2",
    name: "Wireless Headphones",
    price: 89.0,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
    description:
      "Over-ear wireless headphones with active noise cancellation and 30-hour battery life.",
  },
  {
    id: "3",
    name: "Minimalist Watch",
    price: 129.5,
    image:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&q=80",
    description:
      "A clean, minimalist watch with a stainless steel case and genuine leather strap.",
  },
  {
    id: "4",
    name: "Ceramic Pour-Over Set",
    price: 34.0,
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
    description:
      "Hand-glazed ceramic pour-over coffee set including dripper and matching mug.",
  },
  {
    id: "5",
    name: "Everyday Sneakers",
    price: 74.99,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    description:
      "Lightweight, breathable sneakers designed for all-day comfort and versatile style.",
  },
  {
    id: "6",
    name: "Leather Wallet",
    price: 45.0,
    image:
      "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80",
    description:
      "Slim, full-grain leather wallet with RFID protection and six card slots.",
  },
];

export function getAllProducts() {
  return products;
}

export function getProductById(id) {
  return products.find((p) => p.id === id);
}

export default products;
