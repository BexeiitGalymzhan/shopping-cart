import { useLoaderData, useParams, useNavigate } from "react-router-dom";
import ItemCard from "../ItemCard/ItemCard";
import ProductModal from "../ProductModal/ProductModal";
import styles from "./ShopPage.module.css";

export default function ShopPage() {
  const data = useLoaderData();
  const { id } = useParams();
  const navigate = useNavigate();

  const product = id ? data.find((p) => String(p.id) === id) : null;

  function openModal(productId) {
    navigate(`/shop/${productId}`);
  }

  function closeModal() {
    navigate("/shop");
  }

  return (
    <div className={styles.wrapper}>
      <h1>Products</h1>
      <div className={styles.container}>
        {data.map((item) => (
          <ItemCard
            key={item.id}
            id={item.id}
            title={item.title}
            price={item.price}
            imgUrl={item.images[0]}
            onClick={() => openModal(item.id)}
          />
        ))}
      </div>

      {/* Modal is part of ShopPage now */}
      {product && <ProductModal product={product} onClose={closeModal} />}
    </div>
  );
}
