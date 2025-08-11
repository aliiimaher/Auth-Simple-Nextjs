"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginValues } from "@/lib/validation";

export function useLoginForm(defaults: Partial<LoginValues> = {}) {
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: { phone: "", ...defaults },
  });

  // نرمال‌سازی ورودی: حذف غیررقمی و محدود به ۱۱ رقم
  const registerPhone = () =>
    form.register("phone", {
      setValueAs: (v) =>
        String(v ?? "")
          .replace(/\D/g, "")
          .slice(0, 11),
    });

  return { ...form, registerPhone };
}
