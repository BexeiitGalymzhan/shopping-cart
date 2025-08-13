import styles from "./MainPage.module.css";
import { Link } from "react-router-dom";

export default function MainPage() {
  return (
    <>
      <main className={styles.main}>
        <div className={styles.contentBox}>
          <p>New Arrival</p>
          <h1>Discover Our New Collection</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas
            non sem id nunc efficitur facilisis ac eu elit.
          </p>
          <Link to="shop">
            <button>Buy Now</button>
          </Link>
        </div>
      </main>
    </>
  );
}
