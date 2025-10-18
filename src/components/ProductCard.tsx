// src/components/ProductCard.tsx
"use client";

import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

type Product = {
  id: number;
  name: string;
  image: string;
  description?: string;
  price: number;
};

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const router = useRouter();
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="card p-6 text-center">
        <p className="text-gray-500">Product not available</p>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const handleBuyNow = () => {
    addToCart(product, 1);
    router.push("/confirm-details");
  };

  return (
    <div className="card p-6 flex flex-col items-center text-center">
      <Image
        src={product.image || "/images/placeholder.jpg"}
        alt={product.name}
        width={260}
        height={260}
        className="rounded-lg object-cover mb-4"
      />

      <h3 className="text-lg font-semibold mb-1 text-[#2B2B2B]">{product.name}</h3>
      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>

      <div className="flex items-baseline gap-2 mb-4">
        <span className="text-[#D62828] font-bold text-lg">${Number(product.price).toFixed(2)}</span>
      </div>

      <div className="flex gap-3 w-full justify-center">
        <button
          onClick={handleAddToCart}
          className={`btn-secondary flex-1 ${added ? "opacity-90" : ""}`}
        >
          {added ? "Added!" : "Add to Cart"}
        </button>

        <button onClick={handleBuyNow} className="btn-primary flex-1">
          Buy Now
        </button>
      </div>
    </div>
  );
}
