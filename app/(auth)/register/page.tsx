"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { register } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await register({ email, username, password });
      router.push("/login");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24 }}>
      <form
        onSubmit={onSubmit}
        className="card"
        style={{ width: "100%", maxWidth: 460, padding: 24 }}
      >
        <h1 style={{ marginTop: 0 }}>Create Account</h1>
        <p style={{ color: "var(--muted)" }}>Регистрация нового пользователя CodeLab.</p>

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

        <label style={{ display: "grid", gap: 8, marginBottom: 12 }}>
          <span>Username</span>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            type="text"
            required
            minLength={3}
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
            minLength={8}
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
            background: "var(--accent-2)",
            color: "white",
            padding: "12px 14px",
            cursor: "pointer"
          }}
        >
          {loading ? "Creating..." : "Create account"}
        </button>

        <p style={{ marginBottom: 0, marginTop: 14, color: "var(--muted)" }}>
          Уже есть аккаунт? <Link href="/login" style={{ color: "var(--accent)" }}>Войти</Link>
        </p>
      </form>
    </div>
  );
}
