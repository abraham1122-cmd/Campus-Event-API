
import { Roles } from "../roles/roles.enum.js";

export interface User {
  id: number;
  email: string;
  password: string;
  role: Roles;
   refreshTokenHash: string | null;
}
