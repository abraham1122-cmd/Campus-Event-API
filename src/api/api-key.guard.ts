

import { Injectable,
    ExecutionContext,
    UnauthorizedException,
    CanActivate
 } from "@nestjs/common";




 @Injectable()
 export class ApiKeyGuards implements CanActivate{
    canActivate(context: ExecutionContext): boolean  {

        const request = context

        .switchToHttp()
        .getRequest()

        const apikey = request.headers["x-api-key"];

        if(apikey !== process.env.CLASSROOM_API_KEY){
            throw new UnauthorizedException(
                "Invalid Api"
            )
        }

        return true;
 
    }
 }