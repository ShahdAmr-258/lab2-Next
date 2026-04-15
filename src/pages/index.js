import ProductCard from '@/components/ProductCard';
import styles from '@/styles/Home.module.css'

export default function Home({ products }) {
  return (
    <div className={styles.container}>
      <h1>DummyJSON Products</h1>
      <div className={styles.grid}>
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

// استخدام SSG هنا هو الأنسب للمنتجات
export async function getStaticProps() {
  const res = await fetch('https://dummyjson.com/products?limit=8');
  const data = await res.json();
  return { props: { products: data.products } };
}