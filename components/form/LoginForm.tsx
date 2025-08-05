"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "@/validator/loginSchema";
import { LoginFormValues } from "@/lib/types";
import Input from "@/components/UI/Input";
import Button from "@/components/UI/Button";
import { useAuth } from "@/hooks/useAuth";
import styles from "./LoginForm.module.scss";

export default function LoginForm() {
    const { login } = useAuth();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginFormValues) => {
        await login(data);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
            <Input
                label="Phone"
                placeholder="e.g. 09123456789"
                {...register("phone")}
                error={errors.phone?.message}
            />

            <Input
                label="Email"
                type="email"
                placeholder="you@example.com"
                {...register("email")}
                error={errors.email?.message}
            />

            <Input
                label="Password"
                type="password"
                placeholder="******"
                {...register("password")}
                error={errors.password?.message}
            />

            <Button type="submit" loading={isSubmitting}>
                Login
            </Button>
        </form>
    );
}
