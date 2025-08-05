import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.scss";

export default function Home() {
    return (
        <div className={styles.wrapper}>
            <Image
                src="/next.svg"
                alt="Next.js Logo"
                width={160}
                height={40}
                className={styles.logo}
                priority
            />

            <h1 className={styles.title}>Welcome to Flower Shop</h1>
            <p className={styles.subtitle}>
                A modern e-commerce experience built with Next.js and TypeScript
            </p>

            <Link href="/auth" className={styles.loginButton}>
                Go to Login
            </Link>
        </div>
    );
}
