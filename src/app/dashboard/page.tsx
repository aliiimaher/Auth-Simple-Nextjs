"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/Button/Button";
import styles from "./dashboard.module.scss";
import { useAuth } from "@/context/AuthContext";

export default function DashboardPage() {
  const router = useRouter();
  const { user, isReady, logout } = useAuth();

  useEffect(() => {
    if (isReady && !user) router.replace("/auth");
  }, [isReady, user, router]);

  if (!isReady || !user) return null; // وقتی ریدایرکت می‌کنیم

  return (
    <main className={`container ${styles.page}`}>
      <section className={`panel ${styles.card}`}>
        <div className={styles.row}>
          {user.avatar ? (
            <img src={user.avatar} alt={user.name} className={styles.avatar} />
          ) : (
            <div className={styles.avatar} aria-hidden />
          )}
          <div className={styles.meta}>
            <div className={styles.name}>{user.name}</div>
            {user.email && <div className={styles.email}>{user.email}</div>}
          </div>
          <Button
            onClick={() => {
              logout();
              router.replace("/auth");
            }}
          >
            خروج
          </Button>
        </div>

        <h1 className={`h1 ${styles.title}`}>Welcome to the Dashboard 🎉</h1>
        <p className={`p ${styles.subtitle}`}>
          ورود موفقیت‌آمیز بود. این صفحه صرفاً نمونه است.
        </p>
      </section>
    </main>
  );
}
