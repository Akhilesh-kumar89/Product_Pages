"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { products } from "@/data/products";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]); // [{ id, quantity }]
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("cart"));
      if (Array.isArray(saved)) {
        setCart(saved.filter((i) => products.some((p) => p.id === i.id) && i.quantity > 0));
      }
    } catch {
      // ignore broken or unavailable storage
    }
    setLoaded(true);
  }, []);

  // Save only after loading, so the saved cart is not overwritten by []
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem("cart", JSON.stringify(cart));
    } catch {}
  }, [cart, loaded]);

  function addToCart(id, quantity = 1) {
    setCart((items) =>
      items.some((i) => i.id === id)
        ? items.map((i) => (i.id === id ? { ...i, quantity: i.quantity + quantity } : i))
        : [...items, { id, quantity }]
    );
  }

  function updateQuantity(id, quantity) {
    if (quantity < 1) return;
    setCart((items) => items.map((i) => (i.id === id ? { ...i, quantity } : i)));
  }

  function removeFromCart(id) {
    setCart((items) => items.filter((i) => i.id !== id));
  }

  const count = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, count, loaded, addToCart, updateQuantity, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
