export type AppRole = "STUDENT" | "ADMIN";

export interface AuthSessionUser {
  id: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role: AppRole;
}
