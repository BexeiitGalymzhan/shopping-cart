import { useContext, useMemo } from "react";
import CartContext from "./CartContext";

export function useCartItem(id, product) {
  const { cart, addToCart, removeFromCart, setItemQuantity } =
    useContext(CartContext);

  const cartItem = cart.find((item) => item.id === id);
  const quantity = cartItem ? cartItem.quantity : 0;

  const increment = (e) => {
    if (e) e.stopPropagation();
    addToCart(product, 1);
  };

  const decrement = (e) => {
    if (e) e.stopPropagation();
    removeFromCart(id, 1);
  };

  const changeQuantity = (e) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value) && value >= 0) {
      setItemQuantity(id, value);
    }
  };

  return useMemo(
    () => ({ quantity, increment, decrement, changeQuantity }),
    [quantity, increment, decrement, changeQuantity]
  );
}
