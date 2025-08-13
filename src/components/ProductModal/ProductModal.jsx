import styles from "./ProductModal.module.css";

export default function ProductModal({ product, onClose }) {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <img src={product.images[0]} alt={product.title} />
        <h2>{product.title}</h2>
        <p>{product.price}$</p>
        <p>{product.description}</p>

        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
