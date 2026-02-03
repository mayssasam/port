import styles from "../styles/Home.module.css";
import Link from "next/link";

export default function Contact() {
  return (
    <div className={styles.container}>
      <nav className={styles.nav}>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/projects">Projects</Link>
      </nav>

      <main className={styles.main}>
        <h1>Contact Me</h1>
        <p>Email: yourname@email.com</p>
        <p>GitHub: github.com/yourname</p>
      </main>
    </div>
  );
}
