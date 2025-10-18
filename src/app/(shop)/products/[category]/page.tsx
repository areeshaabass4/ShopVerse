"use client";

import { useParams } from "next/navigation";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function CategoryPage() {
  const { category } = useParams();
  const decodedCategory = decodeURIComponent(category as string);

  const filteredProducts = products.filter(
    (p) => p.category.toLowerCase() === decodedCategory.toLowerCase()
  );

  if (filteredProducts.length === 0) {
    return (
      <div className="text-center py-20 text-gray-600 text-lg">
        No products found in {decodedCategory}.
      </div>
    );
  }

  return (
    <div className="px-8 py-12">
      <h1 className="text-3xl font-bold mb-8 text-purple-800">
        {decodedCategory} Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
