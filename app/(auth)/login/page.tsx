"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { login } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("user@example.com");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const result = await login(email, password);
      document.cookie = `user_token=${result.access_token}; path=/; max-age=${result.expires_in}`;
      document.cookie = `user_refresh_token=${result.refresh_token}; path=/; max-age=${60 * 60 * 24 * 7}`;
      router.push("/app/projects");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24 }}>
      <form
        onSubmit={onSubmit}
        className="card"
        style={{ width: "100%", maxWidth: 420, padding: 24 }}
      >
        <h1 style={{ marginTop: 0 }}>Sign In</h1>
        <p style={{ color: "var(--muted)" }}>Вход в пользовательский портал CodeLab.</p>

        <label style={{ display: "grid", gap: 8, marginBottom: 12 }}>
          <span>Email</span>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            required
            style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }}
          />
        </label>

        <label style={{ display: "grid", gap: 8, marginBottom: 16 }}>
          <span>Password</span>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            required
            style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }}
          />
        </label>

        {error ? <p style={{ color: "var(--danger)" }}>{error}</p> : null}

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            border: 0,
            borderRadius: 10,
            background: "var(--accent)",
            color: "white",
            padding: "12px 14px",
            cursor: "pointer"
          }}
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>

        <p style={{ marginBottom: 0, marginTop: 14, color: "var(--muted)" }}>
          Нет аккаунта? <Link href="/register" style={{ color: "var(--accent)" }}>Зарегистрироваться</Link>
        </p>
      </form>
    </div>
  );
}
