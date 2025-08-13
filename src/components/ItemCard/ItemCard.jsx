import styles from "./ItemCard.module.css";
import CartContext from "../../CartContext";
import { useCartItem } from "../../useCartItem";

export default function ItemCard({ id, title, imgUrl, price, onClick }) {
  const { quantity, increment, decrement, changeQuantity } = useCartItem(id, {
    id,
    title,
    imgUrl,
    price,
  });

  return (
    <>
      <div className={styles.card} onClick={onClick}>
        <img src={imgUrl} alt={title} />
        <h4>{title}</h4>
        <p>{price}$</p>
        <div className={styles.inputForm} onClick={(e) => e.stopPropagation()}>
          <button onClick={decrement}>-</button>
          <input
            type="number"
            value={quantity}
            onChange={changeQuantity}
            min="0"
          />
          <button onClick={increment}>+</button>
        </div>
      </div>
    </>
  );
}
