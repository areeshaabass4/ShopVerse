// src/components/Navbar.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { cart } = useCart();
  const count = cart.reduce((s, i) => s + Number(i.quantity || 0), 0);

  return (
    <nav className="navbar sticky top-0 z-50 flex items-center justify-between px-6 py-3 shadow">
      <div className="flex items-center gap-3">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/images/Logo1.jpeg" alt="ShopVerse" width={44} height={44} className="rounded-md" />
          <div className="flex flex-col leading-none">
            <span className="text-2xl font-bold text-[#D62828]">ShopVerse</span>
            <small className="text-xs italic text-[#D62828]">Your Universe of Shopping Awaits.</small>
          </div>
        </Link>
      </div>

      <div className="flex items-center gap-6">
        <Link href="/" className="text-sm font-medium hover:underline">Home</Link>
        <Link href="/products" className="text-sm font-medium hover:underline">Products</Link>
        <Link href="/about" className="text-sm font-medium hover:underline">About</Link>
        <Link href="/signin" className="text-sm font-medium hover:underline">Sign In</Link>
        <Link href="/signup" className="text-sm font-medium hover:underline">Sign Up</Link>
        <Link href="/orders" className="text-sm font-medium hover:underline">Orders</Link>

        <Link href="/cart" className="relative">
          <ShoppingCart size={22} className="text-[#D62828]" />
          {count > 0 && (
            <span className="absolute -top-2 -right-3 bg-[#D62828] text-white rounded-full text-xs w-5 h-5 flex items-center justify-center font-semibold">
              {count}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}
