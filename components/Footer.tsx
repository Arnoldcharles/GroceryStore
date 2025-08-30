import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-green-800 text-white mt-10">
      <div className="container mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        {/* About */}
        <div>
          <h3 className="text-xl font-semibold mb-3">GroceryStore</h3>
          <p className="text-gray-300">
            Fresh groceries at your doorstep. Quality products, affordable prices, fast delivery.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-gray-300">
            <li><Link href="/" className="hover:text-yellow-300">Home</Link></li>
            <li><Link href="/shop" className="hover:text-yellow-300">Shop</Link></li>
            <li><Link href="/about" className="hover:text-yellow-300">About</Link></li>
            <li><Link href="/contact" className="hover:text-yellow-300">Contact</Link></li>
            <li><Link href="/cart" className="hover:text-yellow-300">Cart</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-lg font-semibold mb-3">Contact</h4>
          <p className="text-gray-300">📍 123 Market Road, Lagos</p>
          <p className="text-gray-300">📞 +234 800 123 4567</p>
          <p className="text-gray-300">✉️ support@grocerystore.com</p>
        </div>
      </div>

      <div className="border-t border-green-600 text-center py-4 text-gray-400 text-sm">
        © {new Date().getFullYear()} GroceryStore. All rights reserved.
      </div>
    </footer>
  );
}
