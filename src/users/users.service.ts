

import { Injectable } from "@nestjs/common";
import { User } from "./users.interface.js";
import { Roles } from "../roles/roles.enum.js";


@Injectable()
export class UsersService {
  private users: User[] = [

    {
      id: 1,
      email: "admin@gmail.com",
      // password: "admin1234",
      password: "$argon2id$v=19$m=65536,t=3,p=4$BxQsHYFtJPcopJdnV/yRvQ$cFSHLAB65Vcf2IW75+m2rI0z+dXpF6ySeOJI+V9T+lI",
      role: Roles.ADMIN,
      refreshTokenHash: null

    },


      {
      id: 1,
      email: "organizer@gmail.com",
      // password: "organizer1234",
      password: "$argon2id$v=19$m=65536,t=3,p=4$Me8/UjCbsJvCxl70PolcrA$xhZoFHqt0hQjteiEFh3GfUGp4EazsaBPCnRNBLZ7LvU",
      role: Roles.ORGANIZER,
      refreshTokenHash: null

    },



     {
      id: 3,
      email: "user@gmail.com",
      // password: "user1234",
      password: "$argon2id$v=19$m=65536,t=3,p=4$WS+DW7r3Y9+e9KDX8y9GeA$3IR6kdbbZUbvgm/iZf5KwXZ+4dULKTw8kTWbX5Mq0iY",


      role: Roles.USER,
      refreshTokenHash: null

    },


  ];
  private nextId = 4;

 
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
