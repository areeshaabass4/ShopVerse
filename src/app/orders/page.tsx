"use client";

import { useEffect, useState } from "react";

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem("orders") || "[]");
    setOrders(storedOrders);
  }, []);

  if (orders.length === 0)
    return (
      <div className="text-center mt-20 text-gray-600">
        <p>No past orders yet.</p>
      </div>
    );

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <h2 className="text-3xl font-bold text-[#D62828] mb-6 text-center">
        Your Orders
      </h2>

      <div className="grid gap-6 max-w-3xl mx-auto">
        {orders.map((order, orderIndex) => (
          <div
            key={order.id || `order-${orderIndex}`}
            className="bg-white p-6 rounded-xl shadow border-l-4 border-[#D62828]"
          >
            <div className="mb-4">
              <p className="text-gray-700">
                <strong>Order ID:</strong> {order.id || `#${orderIndex + 1}`}
              </p>
              <p>
                <strong>Date:</strong>{" "}
                {order.date ? new Date(order.date).toLocaleString() : "N/A"}
              </p>
              <p>
                <strong>Total:</strong> ${order.total?.toFixed(2) || "0.00"}
              </p>
              <p>
                <strong>Payment:</strong> {order.payment || "N/A"}
              </p>
              <p>
                <strong>Delivery:</strong> {order.delivery || "N/A"}
              </p>
            </div>

            {Array.isArray(order.items) && order.items.length > 0 ? (
              <div className="grid grid-cols-2 gap-4">
                {order.items.map((item: any, itemIndex: number) => (
                  <div
                    key={item.id || `item-${itemIndex}`}
                    className="flex items-center gap-3 border p-2 rounded-md"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded"
                    />
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-gray-500">x{item.quantity}</p>
                      <p className="text-sm font-medium">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 italic">No item details available.</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
