"use client";
import Link from "next/link";
import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { cart } = useCart();

  return (
    <nav className="bg-green-600 text-white shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-wide">
          Grocery<span className="text-yellow-300">Store</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-6">
          <Link href="/" className="hover:text-yellow-300 transition">Home</Link>
          <Link href="/shop" className="hover:text-yellow-300 transition">Shop</Link>
          <Link href="/about" className="hover:text-yellow-300 transition">About</Link>
          <Link href="/contact" className="hover:text-yellow-300 transition">Contact</Link>
          <Link href="/cart" className="relative">
            <ShoppingCart />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-400 text-green-900 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-1"
        >
          <span className="w-6 h-0.5 bg-white"></span>
          <span className="w-6 h-0.5 bg-white"></span>
          <span className="w-6 h-0.5 bg-white"></span>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-green-700 px-6 pb-4 space-y-3 animate-slideDown">
          <Link href="/" className="block hover:text-yellow-300" onClick={() => setOpen(false)}>Home</Link>
          <Link href="/shop" className="block hover:text-yellow-300" onClick={() => setOpen(false)}>Shop</Link>
          <Link href="/about" className="block hover:text-yellow-300" onClick={() => setOpen(false)}>About</Link>
          <Link href="/contact" className="block hover:text-yellow-300" onClick={() => setOpen(false)}>Contact</Link>
          <Link href="/cart" className="block hover:text-yellow-300" onClick={() => setOpen(false)}>
            Cart ({cart.length})
          </Link>
        </div>
      )}
    </nav>
  );
}
