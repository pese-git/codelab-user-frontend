import { UserShell } from "@/components/user-shell";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <UserShell>{children}</UserShell>;
}
