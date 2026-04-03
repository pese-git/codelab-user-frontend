"use client";

import { FormEvent, useEffect, useState } from "react";

import { createProject, getProjects } from "@/lib/api";
import type { Project } from "@/lib/types";

function getCookie(name: string): string | null {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    return parts.pop()?.split(";").shift() || null;
  }
  return null;
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [name, setName] = useState("");
  const [workspacePath, setWorkspacePath] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getCookie("user_token");
    if (!token) {
      setError("Missing auth token");
      setLoading(false);
      return;
    }

    getProjects(token)
      .then(setProjects)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const onCreate = async (event: FormEvent) => {
    event.preventDefault();
    const token = getCookie("user_token");
    if (!token) {
      setError("Missing auth token");
      return;
    }

    try {
      const project = await createProject(token, { name, workspace_path: workspacePath });
      setProjects((prev) => [project, ...prev]);
      setName("");
      setWorkspacePath("");
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to create project");
    }
  };

  return (
    <section>
      <h1>Projects</h1>
      <p style={{ color: "var(--muted)" }}>Создание и управление пользовательскими проектами.</p>

      <form onSubmit={onCreate} className="card" style={{ padding: 16, marginBottom: 16, maxWidth: 720 }}>
        <h3 style={{ marginTop: 0 }}>New project</h3>
        <div style={{ display: "grid", gap: 10 }}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Project name"
            required
            style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }}
          />
          <input
            value={workspacePath}
            onChange={(e) => setWorkspacePath(e.target.value)}
            placeholder="/Users/sergey/projects/my-app"
            required
            style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }}
          />
          <button
            type="submit"
            style={{
              width: "fit-content",
              border: 0,
              borderRadius: 8,
              background: "var(--accent)",
              color: "white",
              padding: "10px 14px",
              cursor: "pointer"
            }}
          >
            Create project
          </button>
        </div>
      </form>

      {error ? <p style={{ color: "var(--danger)" }}>{error}</p> : null}
      {loading ? <p>Loading projects...</p> : null}

      <div style={{ display: "grid", gap: 10 }}>
        {projects.map((project) => (
          <article key={project.id} className="card" style={{ padding: 16 }}>
            <h3 style={{ marginTop: 0, marginBottom: 6 }}>{project.name}</h3>
            <p style={{ margin: 0, color: "var(--muted)" }}>Workspace: {project.workspace_path}</p>
            <p style={{ margin: "6px 0 0", color: "var(--muted)" }}>
              Created: {new Date(project.created_at).toLocaleString()}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
