import clsx from "clsx";
import React from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./Button.module.scss";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: "primary" | "secondary" | "danger";
    fullWidth?: boolean;
    loading?: boolean;
}

export default function Button({
                                   children,
                                   variant = "primary",
                                   fullWidth = false,
                                   loading = false,
                                   className,
                                   ...props
                               }: ButtonProps) {
    const buttonClass = clsx(
        styles.button,
        styles[variant],
        {
            [styles.fullWidth]: fullWidth,
        },
        className // external class if any
    );

    return (
        <button
            className={buttonClass}
            disabled={props.disabled || loading}
            {...props}
        >
            {loading ? "Loading..." : children}
        </button>
    );
}
