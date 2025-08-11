import { z } from "zod";

export const phoneRegex = /^09\d{9}$/;

export const loginSchema = z.object({
  phone: z
    .string()
    .min(11, "شماره موبایل باید ۱۱ رقم باشد")
    .max(11, "شماره موبایل باید ۱۱ رقم باشد")
    .regex(/^\d+$/, "فقط رقم مجاز است")
    .regex(/^09/, "شماره موبایل باید با 09 شروع شود"),
});

export type LoginValues = z.infer<typeof loginSchema>;
