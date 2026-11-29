

import { SetMetadata } from "@nestjs/common";
import { Roles } from "../../roles/roles.enum.js";



export const ROLES_KEY = "roles";

export const Role=(...roles: Roles[]) => {
    return SetMetadata(ROLES_KEY, roles);
}