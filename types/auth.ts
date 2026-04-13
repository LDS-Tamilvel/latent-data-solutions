import type { Role } from "@prisma/client";

export interface AuthSessionUser {
  id: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role: Role;
}
