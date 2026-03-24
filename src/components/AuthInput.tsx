import type { InputHTMLAttributes } from "react";

type AuthInputProps = {
  label: string;
  id: string;
} & InputHTMLAttributes<HTMLInputElement>;

export default function AuthInput({ label, id, className = "", ...rest }: AuthInputProps) {
  return (
    <div className="auth-field">
      <label htmlFor={id} className="auth-label">
        {label}
      </label>
      <input id={id} className={`auth-input ${className}`.trim()} {...rest} />
    </div>
  );
}
