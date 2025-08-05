import { z } from "zod";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const loginSchema = z.object({
    email: z
        .string()
        .refine((val) => emailRegex.test(val), {
            message: "Invalid email address",
        }),
    password: z.string().min(3, { message: "Password too short" }),
    phone: z
        .string()
        .refine((val) => /^09\d{9}$/.test(val), {
            message: "Phone number must be a valid Iranian mobile number",
        }),
});

export type LoginFormSchema = z.infer<typeof loginSchema>;
