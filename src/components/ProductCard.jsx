import styles from '@/styles/ProductCard.module.css';
import Link from 'next/link';
export default function ProductCard({ product }) {
    return (
      <Link href={`/products/${product.id}`} className={styles.card}>
        <img src={product.thumbnail} alt={product.title} className={styles.image} />
        <h3>{product.title}</h3>
        <p className={styles.price}>{product.price} $</p>
      </Link>
    );
  }