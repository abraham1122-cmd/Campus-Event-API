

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
      password: "$argon2id$v=19$m=65536,t=3,p=4$TrJcUbyUnj42kkXTkMVTtw$WRoDMO1UilM16Vm4pV7IWeFO5dQPbriAnuIsqRwukS0",
      role: Roles.ADMIN,
      refreshTokenHash: null

    },


      {
      id: 2,
      email: "organizer@gmail.com",
      // password: "organizer1234",
      password: " $argon2id$v=19$m=65536,t=3,p=4$BPw8uClvEK4DKPU6bp1fCg$OlUAlWo9gMg5y2MC0BZAD+v08+hB++qYzDOJ44sZmwk",
      role: Roles.ORGANIZER,
      refreshTokenHash: null

    },



     {
      id: 3,
      email: "user@gmail.com",
      // password: "user1234",
      password: "$argon2id$v=19$m=65536,t=3,p=4$jZcVTS28/uRU/qh6XLhXJA$EDFCSJEniD2+ingkitX8AxSjKWcrkzQPQBkbsGr7ALQ",
      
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
