import { z } from "zod";

import type { Approval, LlmProvider, LoginResult, Project, UserSession } from "@/lib/types";

const CORE_API_URL = process.env.NEXT_PUBLIC_CORE_API_URL || "http://localhost:8000";
const AUTH_API_URL = process.env.NEXT_PUBLIC_AUTH_API_URL || "http://localhost:8003/api/v1";

const projectsSchema = z.object({
  projects: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      workspace_path: z.string(),
      created_at: z.string(),
      updated_at: z.string()
    })
  )
});

const approvalsSchema = z.object({
  approvals: z.array(
    z.object({
      id: z.string(),
      type: z.string(),
      status: z.enum(["pending", "approved", "rejected", "timeout"]),
      created_at: z.string(),
      resolved_at: z.string().nullable()
    })
  )
});

const providersSchema = z.object({
  providers: z.array(
    z.object({
      id: z.string(),
      provider_type: z.string(),
      display_name: z.string(),
      is_active: z.boolean(),
      created_at: z.string()
    })
  )
});

const tokenSchema = z.object({
  access_token: z.string(),
  refresh_token: z.string(),
  token_type: z.string(),
  expires_in: z.number()
});

const sessionsSchema = z.object({
  sessions: z.array(
    z.object({
      session_id: z.string(),
      client_id: z.string(),
      created_at: z.string(),
      expires_at: z.string(),
      ip_address: z.string().nullable(),
      user_agent: z.string().nullable()
    })
  )
});

function authHeaders(token?: string): HeadersInit {
  if (!token) {
    return {};
  }

  return { Authorization: `Bearer ${token}` };
}

async function requestJson<T>(
  url: string,
  options?: RequestInit,
  errorPrefix = "Request failed"
): Promise<T> {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`${errorPrefix}: ${response.status}`);
  }
  return (await response.json()) as T;
}

export async function login(email: string, password: string): Promise<LoginResult> {
  const body = new URLSearchParams();
  body.set("grant_type", "password");
  body.set("client_id", "codelab-web-app");
  body.set("username", email);
  body.set("password", password);
  body.set("scope", "api:read api:write");

  const data = await requestJson<unknown>(
    `${AUTH_API_URL}/oauth/token`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body
    },
    "Login failed"
  );

  return tokenSchema.parse(data);
}

export async function register(payload: {
  email: string;
  username: string;
  password: string;
}): Promise<void> {
  const response = await fetch(`${AUTH_API_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error(`Registration failed: ${response.status}`);
  }
}

export async function getProjects(token: string): Promise<Project[]> {
  const data = await requestJson<unknown>(
    `${CORE_API_URL}/my/projects/`,
    { headers: authHeaders(token) },
    "Failed to load projects"
  );
  return projectsSchema.parse(data).projects as Project[];
}

export async function createProject(
  token: string,
  payload: { name: string; workspace_path: string }
): Promise<Project> {
  const data = await requestJson<unknown>(
    `${CORE_API_URL}/my/projects/`,
    {
      method: "POST",
      headers: {
        ...authHeaders(token),
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    },
    "Failed to create project"
  );
  return z
    .object({
      id: z.string(),
      name: z.string(),
      workspace_path: z.string(),
      created_at: z.string(),
      updated_at: z.string()
    })
    .parse(data) as Project;
}

export async function getApprovals(token: string): Promise<Approval[]> {
  const data = await requestJson<unknown>(
    `${CORE_API_URL}/my/approvals/`,
    { headers: authHeaders(token) },
    "Failed to load approvals"
  );
  return approvalsSchema.parse(data).approvals as Approval[];
}

export async function getLlmProviders(token: string): Promise<LlmProvider[]> {
  const data = await requestJson<unknown>(
    `${CORE_API_URL}/my/llm-providers`,
    { headers: authHeaders(token) },
    "Failed to load providers"
  );
  return providersSchema.parse(data).providers as LlmProvider[];
}

export async function getSessions(token: string): Promise<UserSession[]> {
  const data = await requestJson<unknown>(
    `${AUTH_API_URL}/oauth/sessions`,
    { headers: authHeaders(token) },
    "Failed to load sessions"
  );
  return sessionsSchema.parse(data).sessions as UserSession[];
}
