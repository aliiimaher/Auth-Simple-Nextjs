"use client";

import React, { ButtonHTMLAttributes, forwardRef } from "react";
import styles from "./Button.module.scss";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { children, loading, disabled, className, ...rest },
  ref
) {
  return (
    <button
      ref={ref}
      className={styles.button}
      disabled={disabled || loading}
      aria-busy={!!loading}
      {...rest}
    >
      {loading && <span className={styles.spinner} aria-hidden />}
      <span>{children}</span>
    </button>
  );
});

export default Button;
