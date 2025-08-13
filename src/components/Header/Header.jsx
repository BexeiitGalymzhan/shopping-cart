import { useContext } from "react";
import { NavLink } from "react-router-dom";
import styles from "./Header.module.css";
import CartContext from "../../CartContext";

export default function Header() {
  const { cart } = useContext(CartContext);
  return (
    <header className={styles.header}>
      <NavLink
        to="/"
        className={({ isActive }) => (isActive ? styles.selected : undefined)}
      >
        Home
      </NavLink>
      <NavLink
        to="shop"
        className={({ isActive }) => (isActive ? styles.selected : undefined)}
      >
        Shop
      </NavLink>
      <NavLink
        to="cart"
        className={({ isActive }) => (isActive ? styles.selected : undefined)}
      >
        Cart{cart.length > 0 ? ": " + cart.length : ""}
      </NavLink>
    </header>
  );
}
