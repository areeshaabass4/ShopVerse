"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import Image from "next/image";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useCart();

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0)
    return (
      <div className="text-center mt-20 text-gray-600">
        <h2 className="text-2xl font-semibold mb-4">Your Cart is Empty</h2>
        <Link
          href="/products"
          className="text-[#D62828] hover:underline font-medium"
        >
          Continue Shopping →
        </Link>
      </div>
    );

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-[#D62828] mb-6">Your Cart</h2>

      {cart.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between border-b pb-4 mb-4"
        >
          <div className="flex items-center gap-4">
            <Image
              src={item.image}
              alt={item.name}
              width={80}
              height={80}
              className="rounded-md border"
            />
            <div>
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="px-2 py-1 border rounded hover:bg-gray-100"
            >
              -
            </button>
            <span>{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="px-2 py-1 border rounded hover:bg-gray-100"
            >
              +
            </button>
          </div>

          <button
            onClick={() => removeFromCart(item.id)}
            className="text-red-500 text-sm hover:underline"
          >
            Remove
          </button>
        </div>
      ))}

      <div className="text-right mt-6">
        <p className="text-lg font-semibold">
          Subtotal: <span className="text-[#D62828]">${subtotal.toFixed(2)}</span>
        </p>
        <Link
          href="/confirm-details"
          className="inline-block mt-4 bg-[#D62828] text-white px-6 py-2 rounded-lg hover:bg-[#b71c1c]"
        >
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}
