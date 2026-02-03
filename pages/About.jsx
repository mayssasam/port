import styles from "../styles/Home.module.css";
import Link from "next/link";

export default function About() {
  return (
    <div className={styles.container}>
      <nav className={styles.nav}>
        <Link href="/">Home</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/contact">Contact</Link>
      </nav>

      <main className={styles.main}>
        <h1>About Me</h1>
        <p>
          I'm a passionate developer with experience in HTML, CSS, JavaScript,
          React, and Next.js.
        </p>
      </main>
    </div>
  );
}
