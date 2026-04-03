"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const menu = [
  { href: "/app/projects", label: "Projects" },
  { href: "/app/approvals", label: "Approvals" },
  { href: "/app/llm-providers", label: "LLM Providers" },
  { href: "/app/profile", label: "Profile" }
];

export function UserShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div style={{ display: "grid", gridTemplateColumns: "250px 1fr", minHeight: "100vh" }}>
      <aside style={{ background: "#0d223d", color: "#d9e7ff", padding: 18 }}>
        <h2 style={{ marginTop: 0 }}>CodeLab User</h2>
        <nav style={{ display: "grid", gap: 8 }}>
          {menu.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                borderRadius: 8,
                padding: "10px 12px",
                background: pathname === item.href ? "#1a3a63" : "transparent"
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <button
          onClick={() => {
            document.cookie = "user_token=; Max-Age=0; path=/";
            document.cookie = "user_refresh_token=; Max-Age=0; path=/";
            router.push("/login");
          }}
          style={{
            marginTop: 20,
            width: "100%",
            border: 0,
            borderRadius: 8,
            background: "#b42318",
            color: "white",
            padding: "10px 12px",
            cursor: "pointer"
          }}
        >
          Logout
        </button>
      </aside>
      <main style={{ padding: 24 }}>{children}</main>
    </div>
  );
}
