import styles from "../styles/Home.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <div className={styles.container}>
      <nav className={styles.nav}>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/contact">Contact</Link>
      </nav>

      <main className={styles.main}>
        <h1 className={styles.title}>Hi, I'm Mayssa 👋</h1>
        <p className={styles.description}>
          A Frontend Developer building modern web applications.
        </p>
      </main>
    </div>
  );
}
