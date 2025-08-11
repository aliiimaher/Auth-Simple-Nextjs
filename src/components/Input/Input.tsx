"use client";

import React, { forwardRef, InputHTMLAttributes } from "react";
import styles from "./Input.module.scss";

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, id, className, ...rest },
  ref
) {
  const inputId = id || rest.name || "input";
  return (
    <div className={styles.field}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={styles.control}
        {...rest}
      />
      {error && (
        <div id={`${inputId}-error`} role="alert" className={styles.error}>
          {error}
        </div>
      )}
    </div>
  );
});

export default Input;
