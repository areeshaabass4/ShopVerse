"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const router = useRouter();
  const [orderDetails, setOrderDetails] = useState<any>(null);

  useEffect(() => {
    const details = JSON.parse(localStorage.getItem("orderDetails") || "null");
    if (!details) {
      router.push("/confirm-details");
    } else {
      setOrderDetails(details);
    }
  }, [router]);

  if (!orderDetails) return null;

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePlaceOrder = () => {
    const storedOrders = JSON.parse(localStorage.getItem("orders") || "[]");

    const newOrder = {
      id: Date.now(),
      name: orderDetails.name,
      address: orderDetails.address,
      payment: orderDetails.payment,
      delivery: orderDetails.delivery,
      total,
      items: cart,
      date: new Date().toISOString(),
    };

    // ✅ Save order to localStorage
    localStorage.setItem("orders", JSON.stringify([...storedOrders, newOrder]));

    // ✅ Clear cart and temp data
    clearCart();
    localStorage.removeItem("orderDetails");

    // ✅ Redirect to success page
    router.push("/success");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md border-t-4 border-[#D62828]">
        <h2 className="text-2xl font-bold text-center text-[#D62828] mb-6">
          Order Summary
        </h2>

        {/* Show Cart Items */}
        {cart.length > 0 ? (
          <div className="space-y-3">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border-b pb-2"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 object-cover rounded-md"
                  />
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-500">
                      Qty: {item.quantity}
                    </p>
                  </div>
                </div>
                <p className="font-semibold text-gray-700">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center mb-4">Your cart is empty.</p>
        )}

        <div className="mt-4 border-t pt-4">
          <p>
            <strong>Delivery:</strong> {orderDetails.delivery}
          </p>
          <p>
            <strong>Payment:</strong> {orderDetails.payment}
          </p>
          <p className="mt-2 text-lg font-bold text-[#D62828]">
            Total: ${total.toFixed(2)}
          </p>
        </div>

        <button
          onClick={handlePlaceOrder}
          className="w-full bg-[#D62828] text-white py-2 rounded-lg hover:bg-[#b71c1c] mt-6"
        >
          Place Order
        </button>
      </div>
    </div>
  );
}
