// src/components/CartDrawer.tsx
"use client";

import Image from "next/image";
import { useCart } from "@/context/CartContext";

export default function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { cart, updateQuantity, removeFromCart, subtotal } = useCart();

  return (
    <div className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl transition-transform z-50 ${open ? "translate-x-0" : "translate-x-full"}`}>
      <div className="p-4 border-b flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[#D62828]">Your Cart</h3>
        <button onClick={onClose} className="text-gray-600">Close</button>
      </div>

      <div className="p-4 overflow-y-auto max-h-[70vh]">
        {cart.length === 0 ? <p className="text-gray-500">Cart is empty</p> : (
          cart.map((it) => (
            <div key={it.id} className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Image src={it.image} alt={it.name} width={48} height={48} className="rounded" />
                <div>
                  <p className="font-medium">{it.name}</p>
                  <p className="text-sm text-gray-500">${it.price.toFixed(2)}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button onClick={() => updateQuantity(it.id, it.quantity - 1)} className="px-2 py-1 border">−</button>
                <span>{it.quantity}</span>
                <button onClick={() => updateQuantity(it.id, it.quantity + 1)} className="px-2 py-1 border">+</button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="p-4 border-t">
        <div className="flex justify-between mb-3">
          <span className="font-semibold">Subtotal</span>
          <span className="font-semibold text-[#D62828]">${subtotal.toFixed(2)}</span>
        </div>
        <a href="/cart" className="btn-secondary w-full block text-center mb-2">View Cart</a>
        <a href="/confirm-details" className="btn-primary w-full block text-center">Checkout</a>
      </div>
    </div>
  );
}
