import Link from 'next/link';
import styles from '@/styles/Navbar.module.css'

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <ul className={styles.links}>
        <li><Link href="/">Home (DummyJSON)</Link></li>
        <li><Link href="/github">GitHub Repos</Link></li>
      </ul>
    </nav>
  );
}