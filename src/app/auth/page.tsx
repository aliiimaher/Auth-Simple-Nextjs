"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Input from "@/components/Input/Input";
import Button from "@/components/Button/Button";
import styles from "./auth.module.scss";
import { useAuth, STORAGE_KEY } from "@/context/AuthContext";
import type { AppUser, RandomUser } from "@/lib/types";
import { storage } from "@/lib/storage";
import { useLoginForm } from "@/hooks/useLoginForm";

export default function AuthPage() {
  const router = useRouter();
  const { user, isReady, setUser } = useAuth();
  const {
    registerPhone,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    setFocus,
  } = useLoginForm();

  // اگر لاگین هستیم، مستقیم داشبورد
  useEffect(() => {
    if (isReady && user) router.replace("/dashboard");
  }, [isReady, user, router]);

  const onSubmit = async () => {
    try {
      const res = await fetch("https://randomuser.me/api/?results=1&nat=us", {
        cache: "no-store",
      });
      if (!res.ok) throw new Error("Request failed");
      const data: { results?: RandomUser[] } = await res.json();
      const r = data.results?.[0] ?? {};

      const appUser: AppUser = {
        id: r.login?.uuid || crypto.randomUUID(),
        name: `${r.name?.first ?? "User"} ${r.name?.last ?? ""}`.trim(),
        email: r.email,
        avatar: r.picture?.large,
        raw: r,
      };

      storage.set(STORAGE_KEY, appUser);
      setUser(appUser);
      router.push("/dashboard");
    } catch (e) {
      setFocus("phone");
    }
  };

  return (
    <main className={`container ${styles.page}`}>
      <section className={`panel ${styles.card}`}>
        <h1 className={`h1 ${styles.title}`}>ورود</h1>
        <p className={`p ${styles.subtitle}`}>
          لطفاً شماره موبایل را وارد کنید (اعتبارسنجی صرفاً تمرینی است).
        </p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <Input
            label="شماره موبایل"
            placeholder="مثلاً 09123456789"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={11}
            {...registerPhone()}
            error={errors.phone?.message}
            autoFocus
          />

          <Button
            type="submit"
            loading={isSubmitting}
            disabled={!isValid && !isSubmitting}
          >
            ورود / Login
          </Button>
        </form>

        <div className={styles.foot}>
          با کلیک روی «Login»، یک کاربر تستی از RandomUser دریافت می‌شود.
        </div>
      </section>
    </main>
  );
}
