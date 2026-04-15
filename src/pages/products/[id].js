import styles from '@/styles/ProductDetails.module.css';

export default function ProductDetails({ product }) {
  return (
    <div className={styles.container}>
  <div className={styles.content}>
    <img src={product.thumbnail} alt={product.title} />
    <div className={styles.details}>
      <div className={styles.badge}>{product.category}</div>
      <h1>{product.title}</h1>
      <p>{product.description}</p>
      <span className={styles.price}>${product.price}</span>
    </div>
  </div>
</div>
  );
}


export async function getServerSideProps(context) {
  const { id } = context.params; 
  const res = await fetch(`https://dummyjson.com/products/${id}`);
  const product = await res.json();

  return {
    props: { product }
  };
}