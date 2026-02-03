import styles from "../styles/Home.module.css";
import Link from "next/link";

export default function Projects() {
  return (
    <div className={styles.container}>
      <nav className={styles.nav}>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </nav>

      <main className={styles.main}>
        <h1>My Projects</h1>

        <div className={styles.card}>
          <h3>Portfolio Website</h3>
          <p>Personal portfolio built with Next.js.</p>
        </div>

        <div className={styles.card}>
          <h3>Todo App</h3>
          <p>A simple task manager using React.</p>
        </div>
      </main>
    </div>
  );
}
