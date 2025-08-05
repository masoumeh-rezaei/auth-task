import LoginForm from "@/components/form/LoginForm";
import styles from "./auth.module.scss";
import Image from "next/image";

export default function LoginPage() {
    return (
        <div className={styles.wrapper}>
            <div className={styles.box}>
                <div className={styles.formWrapper}>
                    <h1 className={styles.title}>Welcome back</h1>
                    <p className={styles.subtitle}>Login to access your dashboard</p>
                    <LoginForm />
                </div>
                <div className={styles.imageWrapper}>
                    <Image
                        src="/plant.jpg"
                        alt="Login illustration"
                        width={400}
                        height={400}
                        priority
                    />
                </div>
            </div>
        </div>
    );
}
