import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Flutterwave Inline Script */}
        <script src="https://checkout.flutterwave.com/v3.js"></script>
        <title>GroceryStore</title>
      </head>
      <body className="bg-gray-50 text-gray-900">
        <CartProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
