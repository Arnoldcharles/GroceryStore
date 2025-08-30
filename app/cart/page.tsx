"use client";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const { cart, removeFromCart, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleFlutterwavePayment = () => {
    if (typeof window === "undefined") return;
    setLoading(true);

    // @ts-ignore
    window.FlutterwaveCheckout({
      public_key: process.env.NEXT_PUBLIC_FLUTTERWAVE_KEY,
      tx_ref: Date.now().toString(),
      amount: total,
      currency: "NGN",
      payment_options: "card,mobilemoney,ussd",
      customer: {
        email: "customer@email.com",
        phonenumber: "07000000000",
        name: "John Doe",
      },
      customizations: {
        title: "Grocery Store",
        description: "Payment for groceries",
        logo: "/logo.png",
      },
      callback: function (data: any) {
        console.log("Payment successful", data);
        clearCart();
        setLoading(false);
        router.push("/success"); // ✅ redirect here
      },
      onclose: function () {
        setLoading(false);
      },
    });
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
      {cart.length === 0 ? (
        <p className="text-gray-600">Your cart is empty.</p>
      ) : (
        <>
          {cart.map(item => (
            <div key={item.id} className="flex justify-between items-center mb-4">
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p>
                  ₦{item.price.toLocaleString()} x {item.quantity}
                </p>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 hover:underline"
              >
                Remove
              </button>
            </div>
          ))}

          <div className="mt-6 font-bold text-xl">
            Total: ₦{total.toLocaleString()}
          </div>

          <button
            onClick={handleFlutterwavePayment}
            disabled={loading}
            className="mt-4 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition disabled:opacity-50"
          >
            {loading ? "Processing..." : "Pay with Flutterwave"}
          </button>
        </>
      )}
    </div>
  );
}
