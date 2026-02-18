import Head from 'next/head';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Ultimate Pen Shop</title>
        <meta name="description" content="Buy the best pens online!" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <header className={styles.header}>
        <h1>Ultimate Pen Shop</h1>
        <p>Your one-stop shop for high-quality pens!</p>
      </header>

      <main className={styles.main}>
        <section className={styles.producsSection}>
          <h2>Featured Pens</h2>
          <div className={styles.productCard}>
            <h3>Luxury Fountain Pen</h3>
            <p>Price: $49.99</p>
            <button>Add to Cart</button>
          </div>
          <div className={styles.productCard}>
            <h3>Elegant Rollerball Pen</h3>
            <p>Price: $29.99</p>
            <button>Add to Cart</button>
          </div>
          <div className={styles.productCard}>
            <h3>Classic Ballpoint Pen</h3>
            <p>Price: $19.99</p>
            <button>Add to Cart</button>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>&copy; {new Date().getFullYear()} Ultimate Pen Shop</p>
      </footer>
    </div>
  );
}