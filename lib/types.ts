export interface Project {
  id: string;
  name: string;
  workspace_path: string;
  created_at: string;
  updated_at: string;
}

export interface Approval {
  id: string;
  type: string;
  status: "pending" | "approved" | "rejected" | "timeout";
  created_at: string;
  resolved_at: string | null;
}

export interface LlmProvider {
  id: string;
  provider_type: string;
  display_name: string;
  is_active: boolean;
  created_at: string;
}

export interface UserSession {
  session_id: string;
  client_id: string;
  created_at: string;
  expires_at: string;
  ip_address: string | null;
  user_agent: string | null;
}

export interface LoginResult {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  token_type: string;
}
