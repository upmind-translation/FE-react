import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import AuthInput from "../components/AuthInput";
import AuthButton from "../components/AuthButton";
import { useLoginMutation } from "../hooks/useLoginMutation";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginNotification, setLoginNotification] = useState("");
  const loginMutation = useLoginMutation();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      setLoginNotification("Email dan Password tidak boleh kosong");
      resetNotification();
      return;
    }

    try {
      const token = await loginMutation.mutateAsync({ email, password });
      login(token);
      navigate("/dashboard");
    } catch (error) {
      console.error("Login error:", error);
      setLoginNotification(error instanceof Error ? error.message : "Terjadi kesalahan, coba lagi.");
      resetNotification();
    }
  };

  const resetNotification = () => {
    setTimeout(() => {
      setLoginNotification("");
    }, 4000);
  };

  return (
    <div className="auth-layout">
      <div className="auth-card">
        <h1 className="auth-title">Masuk</h1>
        {loginNotification && <div className="auth-notification">{loginNotification}</div>}
        <form onSubmit={handleLogin}>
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
          <AuthButton
            type="submit"
            disabled={loginMutation.isPending}
            text={loginMutation.isPending ? "Memproses..." : "Masuk"}
          />
        </form>
        <p className="auth-footer">
          Belum punya akun?{" "}
          <Link to="/register" className="link-primary">
            Daftar
          </Link>
        </p>
      </div>
    </div>
  );
}
