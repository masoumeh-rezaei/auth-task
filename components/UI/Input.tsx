import { forwardRef, InputHTMLAttributes } from "react";
import styles from "./Input.module.scss";
import clsx from "clsx";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helperText?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, helperText, className, ...props }, ref) => {
        return (
            <div className={styles.inputWrapper}>
                {label && <label className={styles.label}>{label}</label>}

                <input
                    ref={ref}
                    className={clsx(styles.input, className, {
                        [styles.inputError]: !!error,
                    })}
                    aria-invalid={!!error}
                    {...props}
                />

                {error ? (
                    <p className={styles.error}>{error}</p>
                ) : (
                    helperText && <p className={styles.helper}>{helperText}</p>
                )}
            </div>
        );
    }
);

Input.displayName = "Input";
export default Input;
