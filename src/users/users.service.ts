

import { Injectable } from "@nestjs/common";
import { User } from "./users.interface.js";
import { Roles } from "../roles/roles.enum.js";
import { use } from "passport";

@Injectable()
export class UsersService {
  private users: User[] = [];
  private nextId = 1;

 
  findByEmail(email: string): User | undefined {
    return this.users.find(
      (user) => user.email === email.toLowerCase(),
    );
  }

  
  findById(id: number): User | undefined {
    return this.users.find((user) => user.id === id);
  }




  create(email: string, hashedPassword: string, role: Roles): User {
    const user: User = {
      id: this.nextId++,
      email: email.toLowerCase(),
      password: hashedPassword,
      
      refreshTokenHash: null,
      role,
    };

    this.users.push(user);

    return user;
  }

  
  updateRefreshTokenHash(
    userId: number,
    hashedRefreshToken: string | null,
  ) {
    const user = this.findById(userId);

    if (user) {
      user.refreshTokenHash = hashedRefreshToken;
    }

    console.log("stored refresh token:", user?.refreshTokenHash)

    return user;
  }
  
}
