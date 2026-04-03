"use client";

import { useEffect, useState } from "react";

import { getLlmProviders } from "@/lib/api";
import type { LlmProvider } from "@/lib/types";

function getCookie(name: string): string | null {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    return parts.pop()?.split(";").shift() || null;
  }
  return null;
}

export default function LlmProvidersPage() {
  const [providers, setProviders] = useState<LlmProvider[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getCookie("user_token");
    if (!token) {
      setError("Missing auth token");
      setLoading(false);
      return;
    }

    getLlmProviders(token)
      .then(setProviders)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section>
      <h1>LLM Providers</h1>
      <p style={{ color: "var(--muted)" }}>Подключенные LLM провайдеры текущего пользователя.</p>

      {error ? <p style={{ color: "var(--danger)" }}>{error}</p> : null}
      {loading ? <p>Loading providers...</p> : null}

      <div style={{ display: "grid", gap: 10 }}>
        {providers.map((provider) => (
          <article key={provider.id} className="card" style={{ padding: 16 }}>
            <h3 style={{ marginTop: 0, marginBottom: 6 }}>{provider.display_name}</h3>
            <p style={{ margin: 0, color: "var(--muted)" }}>Type: {provider.provider_type}</p>
            <p style={{ margin: "6px 0 0", color: "var(--muted)" }}>
              Status: {provider.is_active ? "Active" : "Disabled"}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
