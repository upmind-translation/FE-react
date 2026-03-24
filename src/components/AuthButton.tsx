import type { ButtonHTMLAttributes } from "react";

type AuthButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  text: string;
};

export default function AuthButton({ text, className = "", ...rest }: AuthButtonProps) {
  return (
    <button className={`auth-button ${className}`.trim()} {...rest}>
      {text}
    </button>
  );
}
