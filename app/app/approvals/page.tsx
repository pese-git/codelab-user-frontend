"use client";

import { useEffect, useState } from "react";

import { getApprovals } from "@/lib/api";
import type { Approval } from "@/lib/types";

function getCookie(name: string): string | null {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    return parts.pop()?.split(";").shift() || null;
  }
  return null;
}

export default function ApprovalsPage() {
  const [items, setItems] = useState<Approval[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getCookie("user_token");
    if (!token) {
      setError("Missing auth token");
      setLoading(false);
      return;
    }

    getApprovals(token)
      .then(setItems)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section>
      <h1>Approvals</h1>
      <p style={{ color: "var(--muted)" }}>Запросы подтверждений от агентов и планов выполнения.</p>

      {error ? <p style={{ color: "var(--danger)" }}>{error}</p> : null}
      {loading ? <p>Loading approvals...</p> : null}

      <table className="card" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <Th>ID</Th>
            <Th>Type</Th>
            <Th>Status</Th>
            <Th>Created</Th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <Td>{item.id}</Td>
              <Td>{item.type}</Td>
              <Td>{item.status}</Td>
              <Td>{new Date(item.created_at).toLocaleString()}</Td>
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
