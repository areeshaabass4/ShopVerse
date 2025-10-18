"use client";

import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useState } from "react";

export default function ConfirmDetailsPage() {
  const { cart } = useCart();
  const router = useRouter();

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [delivery, setDelivery] = useState("standard");
  const [payment, setPayment] = useState("cash");
  const [cardNumber, setCardNumber] = useState("");

  const deliveryFee = delivery === "express" ? 7 : 2;
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const total = subtotal + deliveryFee;

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (payment === "card" && !cardNumber) {
      alert("Please enter your card number.");
      return;
    }

    localStorage.setItem(
      "orderDetails",
      JSON.stringify({ name, address, phone, delivery, payment, total, cart })
    );
    router.push("/checkout");
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-[#D62828] mb-6">
        Confirm Your Details
      </h2>

      <form onSubmit={handleNext} className="space-y-4">
        <input
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <input
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <input
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full p-2 border rounded"
        />

        <div className="flex gap-6 mt-4">
          <div>
            <h4 className="font-semibold mb-2">Delivery Method</h4>
            <label className="block">
              <input
                type="radio"
                name="delivery"
                value="standard"
                checked={delivery === "standard"}
                onChange={() => setDelivery("standard")}
              />{" "}
              Standard ($2)
            </label>
            <label className="block">
              <input
                type="radio"
                name="delivery"
                value="express"
                checked={delivery === "express"}
                onChange={() => setDelivery("express")}
              />{" "}
              Express ($7)
            </label>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Payment Method</h4>
            <label className="block">
              <input
                type="radio"
                name="payment"
                value="cash"
                checked={payment === "cash"}
                onChange={() => setPayment("cash")}
              />{" "}
              Cash on Delivery
            </label>
            <label className="block">
              <input
                type="radio"
                name="payment"
                value="card"
                checked={payment === "card"}
                onChange={() => setPayment("card")}
              />{" "}
              Debit / Credit Card
            </label>
            {payment === "card" && (
              <input
                placeholder="Card Number"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                className="w-full p-2 border rounded mt-2"
              />
            )}
          </div>
        </div>

        <h3 className="text-lg font-semibold mt-6 mb-2">Your Items</h3>
        {cart.map((item) => (
          <div key={item.id} className="flex items-center gap-4 border-b py-2">
            <Image
              src={item.image}
              alt={item.name}
              width={60}
              height={60}
              className="rounded border"
            />
            <p>
              {item.name} × {item.quantity} — ${item.price.toFixed(2)}
            </p>
          </div>
        ))}

        <div className="text-right font-semibold mt-6">
          Total: <span className="text-[#D62828]">${total.toFixed(2)}</span>
        </div>

        <button
          type="submit"
          className="w-full mt-4 bg-[#D62828] hover:bg-[#b71c1c] text-white py-2 rounded-lg"
        >
          Go to Checkout
        </button>
      </form>
    </div>
  );
}
