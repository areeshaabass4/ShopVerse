"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function SuccessPage() {
  const router = useRouter();
  const [latestOrder, setLatestOrder] = useState<any>(null);

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem("orders") || "[]");
    if (storedOrders.length > 0) {
      const lastOrder = storedOrders[storedOrders.length - 1];
      setLatestOrder(lastOrder);
    }
  }, []);

  if (!latestOrder)
    return (
      <div className="text-center mt-20 text-gray-600">
        <p>No recent order found.</p>
        <button
          onClick={() => router.push("/")}
          className="text-[#D62828] underline font-medium mt-4"
        >
          Back to Home
        </button>
      </div>
    );

  // Generate a short unique order ID
  const orderId = `ORD-${latestOrder.date.slice(2, 10).replace(/-/g, "")}-${Math.floor(Math.random() * 900 + 100)}`;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-6">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-[90%] max-w-md border-t-4 border-[#D62828] text-center">
        <div className="text-6xl mb-4">✅</div>
        <h2 className="text-3xl font-bold text-[#D62828] mb-2">
          Order Placed Successfully!
        </h2>
        <p className="text-gray-600 mb-6">
          Thank you for shopping with <span className="font-semibold">ShopVerse</span>.<br />
          Your order has been confirmed.
        </p>

        <div className="bg-gray-50 border rounded-lg p-4 text-left mb-6">
          <p><strong>Order ID:</strong> {orderId}</p>
          <p><strong>Name:</strong> {latestOrder.name}</p>
          <p><strong>Address:</strong> {latestOrder.address}</p>
          <p><strong>Payment:</strong> {latestOrder.payment}</p>
          <p><strong>Total:</strong> ${latestOrder.total.toFixed(2)}</p>
          <p className="text-sm text-gray-500 mt-1">
            Placed on: {new Date(latestOrder.date).toLocaleString()}
          </p>
        </div>

        <button
          onClick={() => router.push("/orders")}
          className="w-full bg-[#F7B801] hover:bg-[#D62828] hover:text-white text-[#D62828] font-semibold py-2 rounded-lg transition"
        >
          View Order History
        </button>

        <button
          onClick={() => router.push("/")}
          className="w-full mt-3 border border-[#D62828] text-[#D62828] hover:bg-[#fff5e6] font-semibold py-2 rounded-lg transition"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}
