import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import AuthInput from "../components/AuthInput";
import AuthButton from "../components/AuthButton";
import { useRegisterMutation } from "../hooks/useRegisterMutation";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [registerNotification, setRegisterNotification] = useState("");
  const registerMutation = useRegisterMutation();

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password || !confirmPassword) {
      setRegisterNotification("Semua field wajib diisi");
      resetNotification();
      return;
    }

    if (password !== confirmPassword) {
      setRegisterNotification("Konfirmasi password tidak sesuai");
      resetNotification();
      return;
    }

    try {
      await registerMutation.mutateAsync({ email, password });
      navigate("/", { replace: true });
    } catch (error) {
      console.error("Register error:", error);
      setRegisterNotification(
        error instanceof Error ? error.message : "Terjadi kesalahan, coba lagi.",
      );
      resetNotification();
    }
  };

  const resetNotification = () => {
    setTimeout(() => {
      setRegisterNotification("");
    }, 4000);
  };

  return (
    <div className="auth-layout">
      <div className="auth-card">
        <h1 className="auth-title">Daftar</h1>
        {registerNotification && (
          <div className="auth-notification">{registerNotification}</div>
        )}
        <form onSubmit={handleRegister}>
          <AuthInput
            id="email"
            label="Email"
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <AuthInput
            id="password"
            label="Kata Sandi"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <AuthInput
            id="confirm-password"
            label="Ulangi Kata Sandi"
            type="password"
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <AuthButton
            type="submit"
            disabled={registerMutation.isPending}
            text={registerMutation.isPending ? "Memproses..." : "Daftar"}
          />
        </form>
        <p className="auth-footer">
          Sudah punya akun?{" "}
          <Link to="/" className="link-primary">
            Masuk
          </Link>
        </p>
      </div>
    </div>
  );
}
