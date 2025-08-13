import { useContext } from "react";
import CartContext from "../../CartContext";
import { useCartItem } from "../../useCartItem";
import styles from "./CartPage.module.css";

export default function CartPage() {
  const { cart } = useContext(CartContext);

  const total = cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <h1>Cart</h1>
        <hr />
        <div className={styles.innerContainer}>
          {cart.map((item) => (
            <CartItem
              id={item.id}
              title={item.title}
              price={item.price}
              imgUrl={item.imgUrl}
            />
          ))}
        </div>
        <h2>Total: {total}$</h2>
      </div>
    </div>
  );
}

function CartItem({ id, title, price, imgUrl }) {
  const { quantity, increment, decrement, changeQuantity } = useCartItem(id, {
    id,
    title,
    price,
    imgUrl,
  });

  return (
    <>
      <div className={styles.cartItem}>
        <img src={imgUrl} alt={title} />
        <div>
          <h3>{title}</h3>
          <p>{price}$</p>
          <div
            className={styles.inputForm}
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={decrement}>-</button>
            <input
              type="number"
              value={quantity}
              onChange={changeQuantity}
              min="0"
              max="99"
            />
            <button onClick={increment}>+</button>
          </div>
        </div>
      </div>
      <h2 className={styles.total}> {price * quantity}$</h2>

      <hr />
    </>
  );
}
