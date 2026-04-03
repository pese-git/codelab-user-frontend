"use client";

import { useEffect, useMemo, useState } from "react";

import { getSessions } from "@/lib/api";
import type { UserSession } from "@/lib/types";

function getCookie(name: string): string | null {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    return parts.pop()?.split(";").shift() || null;
  }
  return null;
}

function decodeJwtPayload(token: string): Record<string, unknown> | null {
  try {
    const parts = token.split(".");
    if (parts.length < 2) {
      return null;
    }
    const payload = JSON.parse(atob(parts[1]));
    if (!payload || typeof payload !== "object") {
      return null;
    }
    return payload as Record<string, unknown>;
  } catch {
    return null;
  }
}

export default function ProfilePage() {
  const token = typeof window !== "undefined" ? getCookie("user_token") : null;
  const [sessions, setSessions] = useState<UserSession[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const payload = useMemo(() => (token ? decodeJwtPayload(token) : null), [token]);

  useEffect(() => {
    if (!token) {
      setError("Missing auth token");
      setLoading(false);
      return;
    }

    getSessions(token)
      .then(setSessions)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, [token]);

  return (
    <section>
      <h1>Profile</h1>
      <p style={{ color: "var(--muted)" }}>Информация о пользователе и активных OAuth-сессиях.</p>

      <article className="card" style={{ padding: 16, marginBottom: 14 }}>
        <h3 style={{ marginTop: 0 }}>JWT payload (debug)</h3>
        <pre
          style={{
            margin: 0,
            background: "#f8fafc",
            borderRadius: 8,
            padding: 10,
            overflowX: "auto"
          }}
        >
          {JSON.stringify(payload, null, 2)}
        </pre>
      </article>

      {error ? <p style={{ color: "var(--danger)" }}>{error}</p> : null}
      {loading ? <p>Loading sessions...</p> : null}

      <table className="card" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <Th>Session</Th>
            <Th>Client</Th>
            <Th>Created</Th>
            <Th>Expires</Th>
          </tr>
        </thead>
        <tbody>
          {sessions.map((session) => (
            <tr key={session.session_id}>
              <Td>{session.session_id}</Td>
              <Td>{session.client_id}</Td>
              <Td>{new Date(session.created_at).toLocaleString()}</Td>
              <Td>{new Date(session.expires_at).toLocaleString()}</Td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return <th style={{ textAlign: "left", borderBottom: "1px solid #e2e8f0", padding: 10 }}>{children}</th>;
}

function Td({ children }: { children: React.ReactNode }) {
  return <td style={{ borderBottom: "1px solid #e2e8f0", padding: 10 }}>{children}</td>;
}
