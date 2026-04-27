export type Role = "student" | "cep";

export interface User {
  id: number;
  username: string;
  email?: string;

  role: Role;
  has_voted: boolean;

  is_active?: boolean;
  is_staff?: boolean;
}