import { getAllProducts } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  const products = getAllProducts();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold">Shop all products</h1>
        <p className="text-gray-500 mt-1">
          Simple, everyday goods. Add to cart or buy now.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
