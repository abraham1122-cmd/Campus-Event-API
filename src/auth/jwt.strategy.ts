

import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { ConfigService } from "@nestjs/config"



@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy){
    constructor(){

        const configService = new ConfigService();

        // const secret = process.env.JWT_ACCESS_SECRET;

        // if(!secret){
        //     throw new Error ("JWT_ACCESS_SECRET doesnt exist");
        // }

        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.getOrThrow<string>('JWT_ACCESS_SECRET'),
            algorithms: ["HS256"]

        })
    }

    async validate(payload: any) {
        return {
            userId: payload.sub,
            email: payload.email,
            role: payload.role
        }
        
    }


}
