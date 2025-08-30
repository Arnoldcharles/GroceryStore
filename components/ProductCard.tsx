"use client";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: any) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg p-4 flex flex-col">
      <img src={product.image} alt={product.name} className="h-40 w-full object-cover rounded-md" />
      <h3 className="mt-2 font-semibold text-gray-800">{product.name}</h3>
      <p className="text-green-600 font-bold">₦{product.price.toLocaleString()}</p>
      <button
        onClick={() => addToCart(product)}
        className="mt-3 bg-green-600 hover:bg-green-700 text-white rounded-lg px-4 py-2 transition"
      >
        Add to Cart
      </button>
    </div>
  );
}
