'use client'
import { useAuth } from "@/hooks/useAuth";
import styles from "./dashboard.module.scss";
import Image from "next/image";
import Button from "@/components/UI/Button";
import {useProtectedRoute} from "@/hooks/useProtectedRedirect";


export default function DashboardContent() {
    const { logout } = useAuth();
    const { user } = useProtectedRoute();

    if (!user) return null;

    return (
        <div className={styles.dashboard}>
            <h1 className={styles.title}>Welcome to the Dashboard</h1>
            <p className={styles.subtitle}>
                Hello, {user.name.first} {user.name.last} 👋
            </p>
            <div className={styles.imageWrapper}>
                <Image
                    src={user.picture.large}
                    alt="User avatar"
                    width={200}
                    height={200}
                />
            </div>
            <Button onClick={logout}>Logout</Button>
        </div>
    );
}
