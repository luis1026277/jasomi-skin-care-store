import React, { useState, useEffect } from "react";
import { ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import products from "./products";
import "./index.css";

export default function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const paymentLinks = {
    1: "https://buy.stripe.com/test_brush",
    2: "https://buy.stripe.com/test_guasha",
    3: "https://buy.stripe.com/test_ledmask"
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
    setCartOpen(true);
  };

  const checkoutNow = (productId) => {
    const url = paymentLinks[productId];
    if (!url) {
      alert("Stripe link not set yet.");
      return;
    }
    window.open(url, "_blank");
  };

  const checkoutCart = () => {
    const bestseller = 1;
    checkoutNow(bestseller);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const [timeLeft, setTimeLeft] = useState("");
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const midnight = new Date();
      midnight.setHours(23, 59, 59, 999);
      const diff = midnight - now;
      if (diff <= 0) return setTimeLeft("00:00:00");
      const hrs = String(Math.floor(diff / (1000 * 60 * 60))).padStart(2, "0");
      const mins = String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, "0");
      const secs = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
      setTimeLeft(`${hrs}:${mins}:${secs}`);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      <header className="flex items-center justify-between p-6 shadow-sm bg-white sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-pink-600">JASOMI SKIN CARE</h1>
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-600 hidden md:block">
            <span className="font-semibold">Flash Sale</span> ends in {timeLeft}
          </div>
          <button
            className="border px-4 py-2 rounded-xl"
            onClick={() => setCartOpen(!cartOpen)}
          >
            <ShoppingCart className="inline mr-2 h-5 w-5" /> Cart ({cart.length})
          </button>
        </div>
      </header>

      <div className="bg-pink-600 text-white text-center py-2 text-sm">
        Use code <span className="font-bold">GLOW20</span> for 20% off today only.
      </div>

      <motion.section
        className="text-center py-16 px-4"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl font-extrabold text-gray-800 mb-4">
          Skincare Tools That Make You Glow ✨
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto mb-6">
          Affordable, trending beauty tools delivered straight to your door.
        </p>
        <a
          href="#shop"
          className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-xl"
        >
          Shop Now
        </a>
      </motion.section>

      <section id="shop" className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6 py-10">
        {products.map((product) => (
          <div key={product.id} className="rounded-2xl shadow-md hover:shadow-lg transition p-4 text-center">
            <img
              src={product.image}
              alt={product.name}
              className="w-48 h-48 object-cover rounded-xl mx-auto mb-4"
            />
            <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
            <p className="text-gray-600 text-sm mb-2">{product.description}</p>
            <span className="text-pink-600 font-bold text-xl mb-4 block">${product.price}</span>
            <div className="flex gap-2 justify-center">
              <button
                className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-xl"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
              <button
                className="border px-4 py-2 rounded-xl"
                onClick={() => checkoutNow(product.id)}
              >
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </section>

      {cartOpen && (
        <motion.div
          className="fixed top-0 right-0 w-80 h-full bg-white shadow-xl p-6 overflow-y-auto"
          initial={{ x: 300 }}
          animate={{ x: 0 }}
          exit={{ x: 300 }}
        >
          <h3 className="text-xl font-bold mb-4">Your Cart</h3>
          {cart.length === 0 ? (
            <p className="text-gray-600">Your cart is empty.</p>
          ) : (
            <div>
              {cart.map((item, index) => (
                <div key={index} className="flex justify-between items-center mb-3">
                  <span>{item.name}</span>
                  <span>${item.price}</span>
                </div>
              ))}
              <div className="mt-4 border-t pt-4 flex justify-between font-bold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <button
                className="w-full mt-6 bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-xl"
                onClick={checkoutCart}
              >
                Checkout Securely
              </button>
            </div>
          )}
        </motion.div>
      )}

      <footer className="px-6 py-10 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} JASOMI SKIN CARE • Privacy • Terms • Contact
      </footer>
    </div>
  );
}