import { useState } from "react";
import CartContext from "./CartContext";

export default function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  function addToCart(product, qty = 1) {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (existing) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + qty } : p
        );
      }
      return [...prev, { ...product, quantity: qty }];
    });
  }

  function removeFromCart(productId, qty = 1) {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === productId);
      if (!existing) return prev;

      if (existing.quantity - qty <= 0) {
        return prev.filter((p) => p.id !== productId);
      }

      return prev.map((p) =>
        p.id === productId ? { ...p, quantity: p.quantity - qty } : p
      );
    });
  }

  function setItemQuantity(productId, quantity) {
    setCart((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity } : item))
    );
  }

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, setItemQuantity }}
    >
      {children}
    </CartContext.Provider>
  );
}
